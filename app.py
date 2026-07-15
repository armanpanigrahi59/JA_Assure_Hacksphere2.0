import os
import requests
import time
import json
import uuid
import hashlib
import random
import struct
import base64
import numpy as np
from flask import Flask, request, jsonify, send_file, Response
from flask_cors import CORS
from werkzeug.utils import secure_filename
import io
from PIL import Image, ImageDraw, ImageFont
app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*", "supports_credentials": True}}, expose_headers=["Content-Disposition"])

# Neon DB connection settings (replace with your actual Neon credentials)
NEON_DB_CONNECTION_STRING = "postgresql://neondb_owner:npg_CRozW6qpM9kx@ep-dawn-thunder-a1kvlsxu-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"

def get_db_conn():
    import psycopg2
    from psycopg2.extras import RealDictCursor
    return psycopg2.connect(NEON_DB_CONNECTION_STRING, cursor_factory=RealDictCursor)

# Create table if not exists
def init_db():
    conn = get_db_conn()
    cur = conn.cursor()
    cur.execute('''
        CREATE TABLE IF NOT EXISTS models (
            id SERIAL PRIMARY KEY,
            uuid VARCHAR(64) UNIQUE NOT NULL,
            filename VARCHAR(256) NOT NULL,
            features JSONB NOT NULL,
            created_at TIMESTAMP DEFAULT NOW()
        );
    ''')
    conn.commit()
    cur.close()
    conn.close()

init_db()

# Similarity threshold for model comparison - models with similarity score above this are considered "similar"
SIMILARITY_THRESHOLD = 0.85

def extract_3d_model_features(model_data):
    """
    Extract shape-based features from a GLB file for comparison
    This is a simplified version that relies on geometric hashing and basic GLB structure analysis
    """
    features = {}
    
    # Basic file statistics
    features['file_size'] = len(model_data)
    features['sha256'] = hashlib.sha256(model_data).hexdigest()
    
    try:
        # GLB structure analysis - extract important metrics from the file
        if len(model_data) < 20:
            return features
        
        # Parse JSON chunk from GLB
        json_chunk_length = struct.unpack('<I', model_data[12:16])[0]
        json_data = model_data[20:20+json_chunk_length]
        glb_json = json.loads(json_data.decode('utf-8'))
        
        # Extract mesh statistics if available
        if 'meshes' in glb_json:
            mesh_count = len(glb_json['meshes'])
            features['mesh_count'] = mesh_count
            
            total_primitives = 0
            for mesh in glb_json['meshes']:
                if 'primitives' in mesh:
                    total_primitives += len(mesh['primitives'])
            features['primitive_count'] = total_primitives
        
        # Extract node hierarchy information
        if 'nodes' in glb_json:
            features['node_count'] = len(glb_json['nodes'])
        
        # Extract accessor information for vertex/index counts if available
        if 'accessors' in glb_json:
            features['accessor_count'] = len(glb_json['accessors'])
            
            # Calculate a rough estimate of vertex count
            vertex_count = 0
            for accessor in glb_json['accessors']:
                if 'count' in accessor:
                    vertex_count += accessor['count']
            features['estimated_vertex_count'] = vertex_count
        
        # Create a shape signature using statistical sampling
        features['geometric_hash'] = geometric_hash_function(model_data)
        
    except Exception as e:
        print(f"Error extracting features from GLB: {str(e)}")
    
    return features

def calculate_model_similarity(features1, features2):
    """
    Calculate similarity score between two models based on their features
    Returns a value between 0.0 (completely different) and 1.0 (identical)
    """
    similarity_score = 0.0
    total_weight = 0.0
    
    # Direct hash comparison (highest weight)
    if features1.get('sha256') == features2.get('sha256'):
        return 1.0  # Identical files
    
    # Geometric hash comparison (high weight)
    if 'geometric_hash' in features1 and 'geometric_hash' in features2:
        geo_hash1 = features1['geometric_hash']
        geo_hash2 = features2['geometric_hash']
        geo_similarity = 0.0
        
        # Calculate similarity of hashes (match first N characters)
        for i in range(min(len(geo_hash1), len(geo_hash2))):
            if geo_hash1[i] == geo_hash2[i]:
                geo_similarity += 1
            else:
                break
        
        geo_similarity = geo_similarity / min(len(geo_hash1), len(geo_hash2))
        similarity_score += geo_similarity * 0.5
        total_weight += 0.5
    
    # Compare numeric features with tolerance
    numeric_features = ['mesh_count', 'primitive_count', 'node_count', 
                       'accessor_count', 'estimated_vertex_count']
    
    for feature in numeric_features:
        if feature in features1 and feature in features2:
            val1 = features1[feature]
            val2 = features2[feature]
            
            # Skip if either value is 0 to avoid division by zero
            if val1 == 0 or val2 == 0:
                continue
            
            # Calculate ratio of smaller to larger (always between 0 and 1)
            ratio = min(val1, val2) / max(val1, val2)
            
            # Each feature contributes equally
            weight = 0.1
            similarity_score += ratio * weight
            total_weight += weight
    
    # File size comparison (lowest weight)
    if 'file_size' in features1 and 'file_size' in features2:
        size1 = features1['file_size']
        size2 = features2['file_size']
        size_ratio = min(size1, size2) / max(size1, size2)
        similarity_score += size_ratio * 0.05
        total_weight += 0.05
    
    # Normalize by total weight
    if total_weight > 0:
        similarity_score = similarity_score / total_weight
    else:
        similarity_score = 0.0
    
    return similarity_score

def find_similar_model(features, conn=None):
    """
    Find the most similar model in the database based on features
    Returns (is_similar, most_similar_uuid, similarity_score)
    """
    close_conn = False
    if conn is None:
        conn = get_db_conn()
        close_conn = True
    
    try:
        cur = conn.cursor()
        cur.execute("SELECT uuid, features FROM models")
        models = cur.fetchall()
        
        if not models:
            if close_conn:
                cur.close()
                conn.close()
            return False, None, 0.0
        
        best_match = None
        highest_score = 0.0
        
        for model in models:
            db_features = model['features']
            similarity = calculate_model_similarity(features, db_features)
            
            if similarity > highest_score:
                highest_score = similarity
                best_match = model['uuid']
        
        is_similar = highest_score >= SIMILARITY_THRESHOLD
        
        if close_conn:
            cur.close()
            conn.close()
            
        return is_similar, best_match, highest_score
        
    except Exception as e:
        print(f"Error finding similar model: {str(e)}")
        if close_conn and 'conn' in locals() and conn:
            conn.close()
        return False, None, 0.0

CORS(app, resources={r"/*": {"origins": "*", "supports_credentials": True}}, expose_headers=["Content-Disposition"])
UPLOAD_FOLDER = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'uploads')
MODEL_FOLDER = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'models')
ALLOWED_EXTENSIONS = {'jpg', 'jpeg', 'png'}
API_KEY = "tsk_Lst58RFnlnOQioW613wqb24s-iK5Pkh2npiqbyhslMB"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(MODEL_FOLDER, exist_ok=True)
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MODEL_FOLDER'] = MODEL_FOLDER
def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS
GEOMETRIC_SECRET = "HackSphere2.0-GeometricSecret-Key"
def generate_gpg_key(model_data, metadata):
    """Generate a GPG key based on model data and metadata"""
    hasher = hashlib.sha256()
    hasher.update(model_data)
    hasher.update(json.dumps(metadata).encode('utf-8'))
    hasher.update(GEOMETRIC_SECRET.encode('utf-8'))
    return hasher.hexdigest()
def geometric_hash_function(model_data):
    """Generate a geometric hash based on the model data using a custom algorithm"""
    seed = int.from_bytes(hashlib.md5(model_data).digest()[:4], byteorder='little')
    random.seed(seed)
    sample_points = [random.randint(0, len(model_data)-1) for _ in range(100)]
    sampled_bytes = bytes([model_data[i] % 256 for i in sample_points])
    hash_input = sampled_bytes + GEOMETRIC_SECRET.encode('utf-8')
    return hashlib.sha256(hash_input).hexdigest()
def add_metadata_to_glb(model_data, metadata):
    """Add metadata to a GLB file"""
    if len(model_data) < 12:
        raise ValueError("Invalid GLB file: too small")
    if model_data[0:4] != b'glTF':
        raise ValueError("Invalid GLB file: incorrect magic")
    if len(model_data) < 20:
        raise ValueError("Invalid GLB file: missing JSON chunk")
    json_chunk_length = struct.unpack('<I', model_data[12:16])[0]
    json_chunk_type = struct.unpack('<I', model_data[16:20])[0]
    if json_chunk_type != 0x4E4F534A:  
        raise ValueError("Invalid GLB file: first chunk is not JSON")
    json_data = model_data[20:20+json_chunk_length]
    glb_json = json.loads(json_data.decode('utf-8'))
    if 'extensions' not in glb_json:
        glb_json['extensions'] = {}
    if 'extras' not in glb_json:
        glb_json['extras'] = {}
    glb_json['extras']['hacksphereMetadata'] = metadata
    new_json_data = json.dumps(glb_json).encode('utf-8')
    padding_length = (4 - (len(new_json_data) % 4)) % 4
    new_json_data += b' ' * padding_length
    new_json_chunk_length = len(new_json_data)
    new_glb = bytearray()
    new_glb.extend(model_data[0:12])
    total_length = 12 + 8 + new_json_chunk_length + (len(model_data) - (20 + json_chunk_length))
    struct.pack_into('<I', new_glb, 8, total_length)
    new_glb.extend(struct.pack('<I', new_json_chunk_length))
    new_glb.extend(struct.pack('<I', 0x4E4F534A))  
    new_glb.extend(new_json_data)
    new_glb.extend(model_data[20 + json_chunk_length:])
    return bytes(new_glb)
def create_watermark_texture(text, width=512, height=512, opacity=0.2):
    """Create a watermark texture with the given text"""
    try:
        
        image = Image.new('RGBA', (width, height), (255, 255, 255, 0))
        draw = ImageDraw.Draw(image)
        
        
        try:
            font = ImageFont.truetype("arial.ttf", 36)
        except IOError:
            font = ImageFont.load_default()
        
        
        text_width, text_height = draw.textsize(text, font=font)
        
        
        for i in range(0, width * 2, text_width + 50):
            for j in range(0, height * 2, text_height + 50):
                draw.text((i - width // 2, j - height // 2), text, 
                          fill=(255, 255, 255, int(255 * opacity)), font=font)
        
        
        with io.BytesIO() as output:
            image.save(output, format="PNG")
            return output.getvalue()
    except Exception as e:
        print(f"Error creating watermark texture: {str(e)}")
        
        return b'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8DwHwAFBQIAX8jx0gAAAABJRU5ErkJggg=='
def add_watermark_to_glb(model_data, watermark_text, opacity=0.2):
    """Add a watermark to a GLB file by embedding a watermark texture"""
    try:
        
        if len(model_data) < 20:
            raise ValueError("Invalid GLB file: too small")
        
        json_chunk_length = struct.unpack('<I', model_data[12:16])[0]
        json_data = model_data[20:20+json_chunk_length]
        glb_json = json.loads(json_data.decode('utf-8'))
        
        
        watermark_data = create_watermark_texture(watermark_text, opacity=opacity)
        watermark_base64 = base64.b64encode(watermark_data).decode('ascii')
        
        
        if 'extras' not in glb_json:
            glb_json['extras'] = {}
        
        glb_json['extras']['watermark'] = {
            'text': watermark_text,
            'timestamp': time.time(),
            'dataUri': f"data:image/png;base64,{watermark_base64}"
        }
        
        
        new_json_data = json.dumps(glb_json).encode('utf-8')
        
        
        padding_length = (4 - (len(new_json_data) % 4)) % 4
        new_json_data += b' ' * padding_length
        
        
        new_json_chunk_length = len(new_json_data)
        new_glb = bytearray()
        
        
        new_glb.extend(model_data[0:12])
        
        
        total_length = 12 + 8 + new_json_chunk_length + (len(model_data) - (20 + json_chunk_length))
        struct.pack_into('<I', new_glb, 8, total_length)
        
        
        new_glb.extend(struct.pack('<I', new_json_chunk_length))
        new_glb.extend(struct.pack('<I', 0x4E4F534A))  
        
        
        new_glb.extend(new_json_data)
        
        
        new_glb.extend(model_data[20 + json_chunk_length:])
        
        return bytes(new_glb)
    except Exception as e:
        print(f"Error adding watermark to GLB: {str(e)}")
        
        return model_data
def convert_image_to_model(file_path):
    print(f"Starting convert_image_to_model for file: {file_path}")
    url = "https://api.tripo3d.ai/v2/openapi/upload/sts"
    headers = {
        "Authorization": f"Bearer {API_KEY}"
    }
    print(f"Uploading image to Tripo3D API")
    with open(file_path, 'rb') as f:
        file_type = file_path.split('.')[-1].lower()
        files = {'file': (file_path, f, f'image/{file_type}')}
        print(f"File type: {file_type}, Content type: image/{file_type}")
        response = requests.post(url, headers=headers, files=files)
    print(f"Upload response status: {response.status_code}")
    response_data = response.json()
    print(f"Upload response data: {response_data}")
    if 'data' not in response_data or 'image_token' not in response_data['data']:
        print(f"Failed to upload image: {response_data}")
        return {"error": "Failed to upload image to Tripo3D API"}, 500
    image_token = response_data["data"]["image_token"]
    print(f"Image token received: {image_token}")
    url = "https://api.tripo3d.ai/v2/openapi/task"
    data = {
        "type": "image_to_model",
        "file": {
            "type": file_type,
            "file_token": image_token
        },
        "texture_quality": "detailed",
        "pbr": True
    }
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {API_KEY}"
    }
    print(f"Creating conversion task with data: {data}")
    response = requests.post(url, headers=headers, json=data)
    print(f"Task creation response status: {response.status_code}")
    response_data = response.json()
    print(f"Task creation response data: {response_data}")
    if 'data' not in response_data or 'task_id' not in response_data['data']:
        print(f"Failed to create conversion task: {response_data}")
        return {"error": "Failed to create conversion task with Tripo3D API"}, 500
    task_id = response_data["data"]["task_id"]
    print(f"Task ID received: {task_id}")
    print(f"Polling for task completion")
    result = receive_one_polling(task_id)
    print(f"Polling result: {result}")
    if 'data' in result and 'result' in result['data'] and 'pbr_model' in result['data']['result']:
        model_url = result["data"]["result"]["pbr_model"]["url"]
        print(f"Model URL received: {model_url}")
        
        
        try:
            # Download model
            print(f"Downloading model from: {model_url}")
            model_response = requests.get(model_url)
            print(f"Model download response status: {model_response.status_code}")
            if model_response.status_code != 200:
                print(f"Failed to download model: {model_response.status_code}")
                return {"error": f"Failed to download the 3D model: Status code {model_response.status_code}"}, 500
            
            model_data = model_response.content
            
            # Extract comprehensive features from the model data
            detailed_features = extract_3d_model_features(model_data)
            print(f"Extracted features: {detailed_features.keys()}")
            
            # Check if a similar model already exists in the database
            conn = get_db_conn()
            is_similar, similar_uuid, similarity_score = find_similar_model(detailed_features, conn)
            
            if is_similar and similar_uuid:
                print(f"Found similar model with UUID: {similar_uuid}, similarity: {similarity_score:.4f}")
                # Get the existing model's filename
                cur = conn.cursor()
                cur.execute("SELECT filename FROM models WHERE uuid = %s", (similar_uuid,))
                existing_model = cur.fetchone()
                existing_filename = existing_model['filename']
                
                # We'll return the existing model's info instead of creating a duplicate
                return {
                    "model_filename": existing_filename,
                    "model_uuid": similar_uuid,
                    "is_duplicate": True,
                    "similarity_score": similarity_score,
                    "features": detailed_features
                }, 200
            else:
                print(f"No similar model found, saving as new model")
                # Create a new model entry
                model_uuid = str(uuid.uuid4())
                model_filename = f"{model_uuid}.glb"
                model_path = os.path.join(app.config['MODEL_FOLDER'], model_filename)
                
                # Save the GLB file
                with open(model_path, 'wb') as f:
                    f.write(model_data)
                print(f"Model saved successfully, file size: {os.path.getsize(model_path)} bytes")
                
                # Add model metadata 
                detailed_features.update({
                    "filename": model_filename,
                    "uuid": model_uuid,
                    "timestamp": time.time()
                })
                
                # Save metadata to Neon DB
                cur = conn.cursor()
                cur.execute(
                    "INSERT INTO models (uuid, filename, features) VALUES (%s, %s, %s)",
                    (model_uuid, model_filename, json.dumps(detailed_features))
                )
                conn.commit()
                cur.close()
                conn.close()
                print(f"Model metadata saved to Neon DB: {model_uuid}")

                return {
                    "model_filename": model_filename, 
                    "model_uuid": model_uuid, 
                    "features": detailed_features,
                    "is_new": True
                }, 200
        except Exception as e:
            print(f"Error downloading model: {str(e)}")
            import traceback
            traceback.print_exc()
            return {"error": f"Failed to download model: {str(e)}"}, 500
    else:
        print(f"Failed to convert image to 3D model: {result}")
        return {"error": "Failed to convert image to 3D model with Tripo3D API"}, 500
def receive_one_polling(task_id):
    url = f"https://api.tripo3d.ai/v2/openapi/task/{task_id}"
    headers = {
        "Authorization": f"Bearer {API_KEY}"
    }
    print(f"Starting polling for task: {task_id}")
    max_attempts = -1  
    attempt = 0
    while True:
        print(f"Polling attempt {attempt+1}/{max_attempts}")
        
        try:
            resp = requests.get(url, headers=headers)
            print(f"Poll response status: {resp.status_code}")
            resp.raise_for_status()
            data = resp.json()
            
            status = data['data']['status']
            print(f"Task status: {status}")
            
            if status not in ['running', 'queued']:
                print(f"Task completed with status: {status}")
                return data
            
            time.sleep(2)  
            attempt += 1
            
        except requests.exceptions.RequestException as e:
            print(f"Error during polling: {str(e)}")
            time.sleep(2)  
            attempt += 1
    print(f"Task polling timed out after {max_attempts} attempts")
    return {"error": "Task timed out"}
@app.route('/api/convert', methods=['POST'])
def convert():
    print("Received /api/convert request")
    print(f"Request files: {list(request.files.keys()) if request.files else 'No files'}")
    print(f"Request form: {list(request.form.keys()) if request.form else 'No form data'}")
    if 'file' not in request.files:
        print("Error: No file part in the request")
        return jsonify({"error": "No file part in the request"}), 400
    file = request.files['file']
    print(f"Received file: {file.filename}, Content type: {file.content_type}")
    if file.filename == '':
        print("Error: No selected file (empty filename)")
        return jsonify({"error": "No selected file (empty filename)"}), 400
    if file and allowed_file(file.filename):
        filename = secure_filename(file.filename)
        file_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(file_path)
        print(f"Saved file to {file_path}")
        
        try:
            print(f"Converting image to model: {file_path}")
            result, status_code = convert_image_to_model(file_path)
            print(f"Conversion result: {result}, status: {status_code}")
            
            if os.path.exists(file_path):
                os.remove(file_path)
                print(f"Cleaned up temporary file: {file_path}")
            
            return jsonify(result), status_code
        except Exception as e:
            print(f"Error during conversion: {str(e)}")
            
            if os.path.exists(file_path):
                os.remove(file_path)
                print(f"Cleaned up temporary file after error: {file_path}")
            return jsonify({"error": str(e)}), 500
    print(f"Error: File type not allowed. Allowed types: {ALLOWED_EXTENSIONS}")
    return jsonify({"error": f"File type not allowed. Allowed types: {ALLOWED_EXTENSIONS}"}), 400
@app.route('/api/models/<filename>', methods=['GET'])
def get_model(filename):
    """Serve the converted 3D model file"""
    try:
        model_path = os.path.join(app.config['MODEL_FOLDER'], filename)
        if os.path.exists(model_path):
            return send_file(model_path, mimetype='model/gltf-binary')
        else:
            return jsonify({"error": "Model not found"}), 404
    except Exception as e:
        return jsonify({"error": str(e)}), 500
@app.route('/api/convertFromUrl', methods=['POST'])
def convert_from_url():
    """Convert an image from a URL to a 3D model"""
    print("Received /api/convertFromUrl request")
    data = request.json
    print(f"Request JSON: {data}")
    if not data or 'imageUrl' not in data:
        print("Error: No image URL provided in request")
        return jsonify({"error": "No image URL provided"}), 400
    image_url = data['imageUrl']
    print(f"Image URL received: {image_url}")
    try:
        print(f"Downloading image from URL: {image_url}")
        response = requests.get(image_url)
        if response.status_code != 200:
            print(f"Failed to download image, status code: {response.status_code}")
            return jsonify({"error": f"Failed to download the image: Status code {response.status_code}"}), 400
        
        print(f"Image downloaded successfully, content type: {response.headers.get('Content-Type')}")
        extension = image_url.split('.')[-1].lower()
        if extension not in ALLOWED_EXTENSIONS:
            print(f"Extension {extension} not in allowed extensions, defaulting to jpg")
            extension = 'jpg'  
        
        filename = f"{uuid.uuid4()}.{extension}"
        file_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        print(f"Saving image to: {file_path}")
        
        with open(file_path, 'wb') as f:
            f.write(response.content)
        print(f"Image saved, file size: {os.path.getsize(file_path)} bytes")
        
        print(f"Converting downloaded image to model")
        result, status_code = convert_image_to_model(file_path)
        print(f"Conversion result: {result}, status: {status_code}")
        
        if os.path.exists(file_path):
            os.remove(file_path)
            print(f"Cleaned up temporary file: {file_path}")
        
        return jsonify(result), status_code
    except Exception as e:
        print(f"Error in convertFromUrl: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500
@app.route('/api/multiview-to-model', methods=['POST'])
def multiview_to_model():
    """Convert multiple images (front, left, back, right views) to a 3D model"""
    data = request.json
    if not data:
        return jsonify({"error": "No data provided"}), 400
    if 'files' not in data:
        return jsonify({"error": "No files provided"}), 400
    if len(data['files']) != 4:
        return jsonify({"error": "Exactly 4 images allowed (front, left, back, right), No Less no more."}), 400
    task_data = {
        "type": "multiview_to_model",
        "files": list(data['files'])
    }
    optional_params = [
        'model_version', 'face_limit', 'texture', 'pbr', 'texture_seed',
        'texture_alignment', 'texture_quality', 'auto_size', 'orientation',
        'quad', 'compress', 'smart_low_poly', 'generate_parts'
    ]
    for param in optional_params:
        if param in data:
            task_data[param] = data[param]
    url = "https://api.tripo3d.ai/v2/openapi/task"
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {API_KEY}"
    }
    try:
        response = requests.post(url, headers=headers, json=task_data)
        response.raise_for_status()
        response_data = response.json()
        
        if 'data' not in response_data or 'task_id' not in response_data['data']:
            return jsonify({"error": "Failed to create multiview-to-model task"}), 500
        
        task_id = response_data["data"]["task_id"]
        
        
        result = receive_one_polling(task_id)
        
        if 'data' in result and 'result' in result['data'] and 'pbr_model' in result['data']['result']:
            model_url = result["data"]["result"]["pbr_model"]["url"]
            
            
            model_filename = f"{uuid.uuid4()}.glb"
            model_path = os.path.join(app.config['MODEL_FOLDER'], model_filename)
            
            
            model_response = requests.get(model_url)
            if model_response.status_code != 200:
                return jsonify({"error": "Failed to download the 3D model"}), 500
            
            
            with open(model_path, 'wb') as f:
                f.write(model_response.content)
            
            return jsonify({"model_filename": model_filename}), 200
        else:
            return jsonify({"error": "Failed to convert images to 3D model", "details": result}), 500
            
    except requests.exceptions.RequestException as e:
        return jsonify({"error": f"API request failed: {str(e)}"}), 500
    except Exception as e:
        return jsonify({"error": f"An unexpected error occurred: {str(e)}"}), 500
@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({"status": "ok"}), 200
@app.route('/api/add-metadata', methods=['POST'])
def add_metadata():
    """Add metadata with GPG key and geometric verification to a GLB file"""
    if 'file' not in request.files:
        return jsonify({"error": "No file part"}), 400
    file = request.files['file']
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400
    metadata = request.form.get('metadata', '{}')
    try:
        metadata_json = json.loads(metadata)
    except json.JSONDecodeError:
        return jsonify({"error": "Invalid metadata JSON"}), 400
    if 'owner' not in metadata_json:
        metadata_json['owner'] = "HackSphere2.0"
    metadata_json['timestamp'] = time.time()
    try:
        
        model_data = file.read()
        
        
        gpg_key = generate_gpg_key(model_data, metadata_json)
        geometric_hash = geometric_hash_function(model_data)
        
        
        metadata_json['gpg_key'] = gpg_key
        metadata_json['geometric_verification'] = geometric_hash
        
        
        enhanced_model = add_metadata_to_glb(model_data, metadata_json)
        
        
        filename = secure_filename(file.filename)
        base_filename = os.path.splitext(filename)[0]
        enhanced_filename = f"{base_filename}_secured_{uuid.uuid4().hex[:8]}.glb"
        enhanced_model_path = os.path.join(app.config['MODEL_FOLDER'], enhanced_filename)
        
        with open(enhanced_model_path, 'wb') as f:
            f.write(enhanced_model)
        
        return jsonify({
            "success": True,
            "message": "Metadata added successfully",
            "model_filename": enhanced_filename,
            "metadata": metadata_json
        }), 200
    except Exception as e:
        return jsonify({"error": f"Failed to add metadata: {str(e)}"}), 500
@app.route('/api/add-watermark', methods=['POST'])
def add_watermark():
    """Add a low opacity watermark to a GLB file"""
    if 'file' not in request.files:
        return jsonify({"error": "No file part"}), 400
    file = request.files['file']
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400
    watermark_text = request.form.get('text', 'HackSphere 2.0')
    try:
        opacity = float(request.form.get('opacity', '0.2'))
        if opacity < 0.05 or opacity > 0.5:
            opacity = 0.2  
    except ValueError:
        opacity = 0.2  
    try:
        
        model_data = file.read()
        
        
        watermarked_model = add_watermark_to_glb(model_data, watermark_text, opacity)
        
        
        filename = secure_filename(file.filename)
        base_filename = os.path.splitext(filename)[0]
        watermarked_filename = f"{base_filename}_watermarked_{uuid.uuid4().hex[:8]}.glb"
        watermarked_model_path = os.path.join(app.config['MODEL_FOLDER'], watermarked_filename)
        
        with open(watermarked_model_path, 'wb') as f:
            f.write(watermarked_model)
        
        return jsonify({
            "success": True,
            "message": "Watermark added successfully",
            "model_filename": watermarked_filename,
            "watermark": {
                "text": watermark_text,
                "opacity": opacity
            }
        }), 200
    except Exception as e:
        return jsonify({"error": f"Failed to add watermark: {str(e)}"}), 500
@app.route('/api/verify-metadata', methods=['POST'])
def verify_metadata():
    """Verify the metadata and integrity of a GLB file"""
    if 'file' not in request.files:
        return jsonify({"error": "No file part"}), 400
    file = request.files['file']
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400
    try:
        
        model_data = file.read()
        
        
        if len(model_data) < 20:
            return jsonify({"error": "Invalid GLB file: too small"}), 400
        
        json_chunk_length = struct.unpack('<I', model_data[12:16])[0]
        json_data = model_data[20:20+json_chunk_length]
        glb_json = json.loads(json_data.decode('utf-8'))
        
        
        if 'extras' not in glb_json or 'hacksphereMetadata' not in glb_json['extras']:
            return jsonify({
                "verified": False,
                "message": "No HackSphere metadata found in this GLB file"
            }), 200
        
        metadata = glb_json['extras']['hacksphereMetadata']
        
        
        if 'gpg_key' not in metadata or 'geometric_verification' not in metadata:
            return jsonify({
                "verified": False,
                "message": "Incomplete metadata: missing verification keys"
            }), 200
        
        stored_gpg_key = metadata['gpg_key']
        stored_geometric_hash = metadata['geometric_verification']
        
        
        verification_metadata = metadata.copy()
        verification_metadata.pop('gpg_key')
        verification_metadata.pop('geometric_verification')
        
        
        calculated_gpg_key = generate_gpg_key(model_data, verification_metadata)
        calculated_geometric_hash = geometric_hash_function(model_data)
        
        
        gpg_verified = stored_gpg_key == calculated_gpg_key
        geometric_verified = stored_geometric_hash == calculated_geometric_hash
        
        return jsonify({
            "verified": gpg_verified and geometric_verified,
            "gpg_verified": gpg_verified,
            "geometric_verified": geometric_verified,
            "metadata": metadata
        }), 200
    except Exception as e:
        return jsonify({"error": f"Verification failed: {str(e)}"}), 500
if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)

# Compare endpoint
@app.route('/api/compare', methods=['POST'])
def compare_models():
    """Compare features of two models by their UUIDs in Neon DB"""
    data = request.json
    
    # Support comparing by UUID or by uploading a new model to compare against all others
    if data and 'upload_model' in data and data['upload_model']:
        # This is a special case where we're comparing an uploaded model against all models in DB
        if 'model_data_base64' not in data:
            return jsonify({"error": "Missing model_data_base64 for model upload comparison"}), 400
            
        try:
            # Decode the model data
            model_data = base64.b64decode(data['model_data_base64'])
            
            # Extract features from this model
            model_features = extract_3d_model_features(model_data)
            
            # Find the most similar model
            is_similar, similar_uuid, similarity_score = find_similar_model(model_features)
            
            if is_similar and similar_uuid:
                # Get the details of the similar model
                conn = get_db_conn()
                cur = conn.cursor()
                cur.execute("SELECT * FROM models WHERE uuid = %s", (similar_uuid,))
                similar_model = cur.fetchone()
                cur.close()
                conn.close()
                
                return jsonify({
                    "is_similar": True,
                    "similarity_score": similarity_score,
                    "similar_model": {
                        "uuid": similar_uuid,
                        "filename": similar_model['filename'],
                        "features": similar_model['features']
                    },
                    "uploaded_features": model_features
                }), 200
            else:
                return jsonify({
                    "is_similar": False,
                    "message": "No similar model found in database",
                    "uploaded_features": model_features
                }), 200
                
        except Exception as e:
            return jsonify({"error": f"Error comparing uploaded model: {str(e)}"}), 500
    
    # Standard comparison between two UUIDs
    elif data and 'uuid1' in data and 'uuid2' in data:
        try:
            conn = get_db_conn()
            cur = conn.cursor()
            cur.execute("SELECT * FROM models WHERE uuid = %s", (data['uuid1'],))
            model1 = cur.fetchone()
            cur.execute("SELECT * FROM models WHERE uuid = %s", (data['uuid2'],))
            model2 = cur.fetchone()
            cur.close()
            conn.close()
            
            if not model1 or not model2:
                return jsonify({"error": "One or both models not found"}), 404
                
            # Get features and calculate detailed similarity
            features1 = model1['features']
            features2 = model2['features']
            similarity_score = calculate_model_similarity(features1, features2)
            
            # Prepare detailed comparison data
            comparison = {
                "similarity_score": similarity_score,
                "is_similar": similarity_score >= SIMILARITY_THRESHOLD,
                "file_size_diff": abs(features1.get('file_size', 0) - features2.get('file_size', 0)),
                "geometric_hash_match": features1.get('geometric_hash', '') == features2.get('geometric_hash', ''),
                "uuid1": model1['uuid'],
                "uuid2": model2['uuid'],
                "filename1": model1['filename'],
                "filename2": model2['filename']
            }
            
            # Add mesh statistics if available
            for stat in ['mesh_count', 'primitive_count', 'node_count', 'accessor_count', 'estimated_vertex_count']:
                if stat in features1 and stat in features2:
                    comparison[f"{stat}_diff"] = abs(features1[stat] - features2[stat])
                    comparison[f"{stat}_ratio"] = min(features1[stat], features2[stat]) / max(features1[stat], features2[stat]) if max(features1[stat], features2[stat]) > 0 else 1.0
            
            return jsonify({
                "comparison": comparison, 
                "features1": features1, 
                "features2": features2
            }), 200
        except Exception as e:
            return jsonify({"error": f"Error comparing models by UUID: {str(e)}"}), 500
    else:
        return jsonify({"error": "Invalid request. Must provide either 'uuid1' and 'uuid2' or 'upload_model' with model data"}), 400

@app.route('/api/find-similar', methods=['POST'])
def find_similar_models():
    """Find models similar to a given model or get the most similar pairs in the database"""
    data = request.json
    
    # Check if we're comparing all models against each other to find similar pairs
    find_all_pairs = data.get('find_all_pairs', False) if data else False
    
    if find_all_pairs:
        try:
            # Get all models
            conn = get_db_conn()
            cur = conn.cursor()
            cur.execute("SELECT uuid, filename, features FROM models")
            models = cur.fetchall()
            cur.close()
            conn.close()
            
            if len(models) < 2:
                return jsonify({"message": "Not enough models in database for comparison"}), 200
                
            # Find all pairs with similarity above threshold
            similar_pairs = []
            for i in range(len(models)):
                for j in range(i+1, len(models)):
                    model1 = models[i]
                    model2 = models[j]
                    
                    features1 = model1['features']
                    features2 = model2['features']
                    
                    similarity = calculate_model_similarity(features1, features2)
                    
                    if similarity >= SIMILARITY_THRESHOLD:
                        similar_pairs.append({
                            "model1": {
                                "uuid": model1['uuid'],
                                "filename": model1['filename']
                            },
                            "model2": {
                                "uuid": model2['uuid'],
                                "filename": model2['filename']
                            },
                            "similarity_score": similarity
                        })
            
            # Sort by similarity (highest first)
            similar_pairs.sort(key=lambda x: x["similarity_score"], reverse=True)
            
            return jsonify({
                "similar_pairs": similar_pairs,
                "total_pairs": len(similar_pairs),
                "total_models": len(models)
            }), 200
            
        except Exception as e:
            return jsonify({"error": f"Error finding similar pairs: {str(e)}"}), 500
    
    # Finding models similar to a specific UUID
    elif data and 'uuid' in data:
        try:
            model_uuid = data['uuid']
            threshold = data.get('threshold', SIMILARITY_THRESHOLD)
            
            # Get the model features
            conn = get_db_conn()
            cur = conn.cursor()
            cur.execute("SELECT features FROM models WHERE uuid = %s", (model_uuid,))
            model = cur.fetchone()
            
            if not model:
                cur.close()
                conn.close()
                return jsonify({"error": f"Model with UUID {model_uuid} not found"}), 404
                
            # Get all other models to compare against
            cur.execute("SELECT uuid, filename, features FROM models WHERE uuid != %s", (model_uuid,))
            other_models = cur.fetchall()
            cur.close()
            conn.close()
            
            # Calculate similarity with all other models
            similar_models = []
            target_features = model['features']
            
            for other in other_models:
                similarity = calculate_model_similarity(target_features, other['features'])
                
                if similarity >= threshold:
                    similar_models.append({
                        "uuid": other['uuid'],
                        "filename": other['filename'],
                        "similarity_score": similarity
                    })
            
            # Sort by similarity (highest first)
            similar_models.sort(key=lambda x: x["similarity_score"], reverse=True)
            
            return jsonify({
                "target_uuid": model_uuid,
                "similar_models": similar_models,
                "total_similar": len(similar_models),
                "threshold": threshold
            }), 200
            
        except Exception as e:
            return jsonify({"error": f"Error finding similar models: {str(e)}"}), 500
    else:
        return jsonify({"error": "Invalid request. Must provide either 'uuid' or 'find_all_pairs'"}), 400

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)
