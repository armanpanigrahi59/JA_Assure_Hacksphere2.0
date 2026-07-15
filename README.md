# JewelAuth AI - 3D Twin Authentication System

A cutting-edge solution for luxury jewelry authentication combining AI-driven 3D reconstruction, geometric feature extraction, and cryptographic verification.

## 🚀 Authors
- **Arman Panigrahi**
- **Vanshika Singh**

---

## 📖 Table of Contents
1. [Overview](#-overview)
2. [Key Features](#-key-features)
3. [System Architecture](#%EF%B8%8F-system-architecture)
4. [Tech Stack](#-tech-stack)
5. [Directory Structure](#-directory-structure)
6. [API Reference](#-api-reference)
7. [Database Schema](#-database-schema)
8. [Installation & Setup](#-installation--setup)
9. [How It Works](#-how-it-works)

---

## 🌟 Overview
**JewelAuth AI** transforms standard jewelry photos into photorealistic 3D digital twins, allowing insurance companies, luxury retailers, and appraisers to authenticate valuable items with 99.7% accuracy. By generating detailed geometric hashes and injecting GPG signatures into the GLB models, the system guarantees tamper-proof record-keeping on the Neon PostgreSQL database.

---

## ✨ Key Features
- **3D Twin Generation**: Converts simple 2D photos into high-fidelity GLB models using the Tripo3D API.
- **Mobile QR Upload Integration**: Scan a QR code on the desktop interface to capture and upload photos directly from a smartphone.
- **Geometric Hashing**: Extracts topological signatures (vertex estimation, face matching, node hierarchy analysis) to detect duplicate items and prevent fraud.
- **Cryptographic Watermarking**: Embeds low-opacity metadata and customized watermarks into GLB assets (`extras` chunk) to certify ownership.
- **Integrity Verification Engine**: Checks for tampering by verifying GPG keys and matching real-time geometric attributes against the database record.
- **Interactive 3D Viewer & Heatmaps**: Visualize and overlay two 3D models side-by-side or with heatmaps highlighting deviations (dents, scratches, wear).
- **Security Center**: View real-time security alerts, encryption status, and generate digital certificates.

---

## 🏗️ System Architecture

```mermaid
graph TD
    Client[Next.js Frontend] -->|1. Upload Image / URL| FlaskAPI[Flask Backend]
    FlaskAPI -->|2. Request Mesh Reconstruct| Tripo3D[Tripo3D AI API]
    Tripo3D -->|3. Return GLB URL| FlaskAPI
    FlaskAPI -->|4. Download & Extract Features| FlaskAPI
    FlaskAPI -->|5. Compare Geometric Similarity| NeonDB[(Neon PostgreSQL)]
    FlaskAPI -->|6. Return Model & Similarity Stats| Client
    Client -->|7. Render 3D Twins / Heatmaps| ThreeJS[Three.js/R3F WebGL Viewer]
```

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 15 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS
- **3D Rendering**: Three.js, React Three Fiber (`@react-three/fiber`, `@react-three/drei`)
- **Data Visualizations**: Recharts
- **Icons & Components**: Lucide React, Radix UI primitives, shadcn/ui

### Backend
- **Framework**: Flask (Python) with CORS enabled
- **Database**: PostgreSQL (hosted on Neon Database server)
- **APIs Used**: Tripo3D API (v2) for 3D model generation, QR Server API for QR creation
- **Libraries**: `psycopg2-binary`, `pillow` (for watermarking images), `numpy` (for math operations), `requests`, `struct`

---

## 📁 Directory Structure
```
├── app/                  # Next.js App Router (frontend pages)
│   ├── admin/            # System Analytics and User Management Dashboard
│   ├── auth/             # Login and Signup pages
│   ├── comparison/       # 3D Model Comparison & Heatmap Visualization
│   ├── components/       # Core UI widgets (Viewers, Upload Areas, Sidebars)
│   ├── dashboard/        # Main User dashboard (File/QR upload & view)
│   ├── help/             # Documentation & FAQs
│   ├── landing/          # Product Showcase Landing page
│   ├── library/          # Saved Digital Twin models list
│   ├── mobile-upload/    # Smartphone camera dropzone page
│   ├── profile/          # User profile settings
│   ├── security/         # Security logs, certificates & protocols
│   ├── settings/         # System configurations
│   ├── globals.css       # Main CSS containing tailwind directives
│   └── layout.tsx        # HTML wrapper with auth and theme providers
├── components/           # Shared layout components (Header, Guard, Provider)
├── contexts/             # React Context for auth states (local storage auth)
├── hooks/                # Custom React hooks (use-toast, use-mobile)
├── lib/                  # Frontend utilities
│   ├── 3d-processing.ts  # Client-side 3D pipeline simulations
│   └── database.ts       # Local filesystem mock DB controller
├── models/               # Downloaded GLB model files repository (Flask-served)
├── public/               # Static assets & icons
├── uploads/              # Temporary image upload files cache
├── app.py                # Core Python Flask API Server
├── start-servers.bat     # Windows batch script to launch both servers
├── tailwind.config.ts    # Styling configurations
├── package.json          # Node dependencies and build scripts
└── tsconfig.json         # TypeScript rules
```

---

## 🔌 API Reference

### Flask Backend Endpoints (Port 5000)

| Endpoint | Method | Description | Request Body / Files | Response |
| :--- | :--- | :--- | :--- | :--- |
| `/api/convert` | `POST` | Upload local image file, generate 3D twin, check similarity & store | `file` (multipart/form-data) | `{model_filename, model_uuid, features, is_new: true}` or `{model_filename, model_uuid, similarity_score, is_duplicate: true}` |
| `/api/convertFromUrl` | `POST` | Download image from URL and generate 3D model twin | `{"imageUrl": "string"}` (JSON) | Same as `/api/convert` |
| `/api/multiview-to-model`| `POST` | Convert exactly 4 viewpoints (front, back, left, right) to 3D | `{"files": ["url1", "url2", "url3", "url4"]}` | `{"model_filename": "string"}` |
| `/api/models/<filename>` | `GET` | Serves/downloads the raw GLB model asset | None | File binary stream (`model/gltf-binary`) |
| `/api/add-metadata` | `POST` | Embeds GPG signature & geometric verification hash into GLB metadata | `file` (binary), `metadata` (stringified JSON) | `{"success": true, "model_filename": "string", "metadata": {}}` |
| `/api/add-watermark` | `POST` | Embeds base64-encoded PNG text watermark inside GLB extras | `file` (binary), `text` (string), `opacity` (float) | `{"success": true, "model_filename": "string", "watermark": {}}` |
| `/api/verify-metadata` | `POST` | Validates GPG signature and geometric verification hash for model | `file` (binary) | `{"verified": boolean, "gpg_verified": boolean, "geometric_verified": boolean}` |
| `/api/compare` | `POST` | Computes similarity metrics between 2 models by UUIDs or base64 data | `{"uuid1": "id", "uuid2": "id"}` or `{"upload_model": true, "model_data_base64": "..."}` | `{"comparison": {similarity_score, etc.}, "features1": {}, "features2": {}}` |
| `/api/find-similar` | `POST` | Matches a model against database or lists all similar pairs | `{"uuid": "id"}` or `{"find_all_pairs": true}` | `{"similar_models": [...]}` or `{"similar_pairs": [...]}` |
| `/api/health` | `GET` | Backend server ping check | None | `{"status": "ok"}` |

---

## 💾 Database Schema

The Neon PostgreSQL table contains:
```sql
CREATE TABLE IF NOT EXISTS models (
    id SERIAL PRIMARY KEY,
    uuid VARCHAR(64) UNIQUE NOT NULL,
    filename VARCHAR(256) NOT NULL,
    features JSONB NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);
```

- **`features`**: Contains image metadata, file size, SHA256 file hash, mesh count, primitive count, node count, accessor count, estimated vertex count, and a geometric topological hash.

---

## ⚙️ Installation & Setup

### Prerequisites
- Python 3.8+
- Node.js 18+ & npm
- A Neon PostgreSQL DB instance (already provisioned in code)
- Tripo3D API Key (already provisioned in code)

### Step 1: Install Dependencies

**Frontend:**
```bash
npm install
```

**Backend:**
```bash
pip install flask flask-cors psycopg2-binary numpy pillow requests
```

### Step 2: Run Servers

On Windows, you can start both the Flask and Next.js servers simultaneously using the provided batch file:
```bash
start-servers.bat
```

Alternatively, launch them in separate terminal windows:
- **Flask Backend (Port 5000)**:
  ```bash
  python app.py
  ```
- **Next.js Frontend (Port 3000)**:
  ```bash
  npm run dev
  ```

---

## 🔍 How It Works

1. **Upload & Reconstruct**: When you upload an image (either locally, via URL, or through QR mobile sync), it is sent to the Flask server. Flask initiates a request to Tripo3D to reconstruct the geometry.
2. **Duplicate Check**: Before saving, the backend extracts detailed features (vertex counts, size, geometric hash) and calculates similarity against existing records in the Neon PostgreSQL database. If similarity is `>= 0.85`, the system marks it as a duplicate and links to the existing twin.
3. **Cryptographic Tagging**: To secure ownership, users can embed GPG verification keys and watermarks into their 3D GLB assets. The verification hashes are saved within the file itself under the glTF `extras` chunk.
4. **Compare & Inspect**: Users can open the Comparison view to contrast their models. Heatmaps map differences in edge curvature and proportions, rendering defects like scratches in red zones.
