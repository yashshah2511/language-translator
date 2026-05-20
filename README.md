# Language Translator 🌍

A powerful and user-friendly language translation application built with a modern tech stack. This project combines a FastAPI backend with intelligent language detection and translation capabilities, paired with a responsive React frontend.

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation Guide](#installation-guide)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Development Workflow](#development-workflow)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)

---

## 📖 Project Overview

**Language Translator** is a web application that provides real-time language translation services. It leverages HuggingFace Transformers for accurate translations across multiple language pairs. The application supports both text translation and file-based translation capabilities.

**Tech Stack:**
- **Backend:** FastAPI (Python)
- **Frontend:** React with Tailwind CSS & Material UI
- **Translation Engine:** HuggingFace Transformers
- **Language Detection:** langdetect
- **File Handling:** PyPDF2

---

## ✨ Features

- ✅ **Real-time Text Translation** - Translate text instantly between multiple languages
- ✅ **File Translation** - Upload and translate PDF documents
- ✅ **Language Detection** - Automatic source language detection
- ✅ **Multiple Language Pairs** - Support for various language combinations
- ✅ **RESTful API** - Clean and easy-to-use API endpoints
- ✅ **Responsive UI** - Modern, user-friendly interface
- ✅ **CORS Support** - Cross-origin requests enabled
- ✅ **Health Check** - Built-in API health monitoring
- ✅ **Error Handling** - Comprehensive error handling and logging

---

## 📁 Project Structure

```
language_translator/
├── backend/                          # FastAPI Backend Application
│   ├── requirements.txt             # Python dependencies
│   └── app/
│       ├── __init__.py
│       ├── main.py                  # FastAPI app entry point
│       ├── api/
│       │   ├── __init__.py
│       │   └── v1/
│       │       ├── __init__.py
│       │       ├── api.py            # API router configuration
│       │       └── endpoints/
│       │           ├── __init__.py
│       │           ├── translate.py  # Text translation endpoint
│       │           └── file_translate.py  # File translation endpoint
│       ├── core/
│       │   ├── __init__.py
│       │   ├── config.py             # Configuration settings
│       │   └── logging.py            # Logging configuration
│       ├── schemas/
│       │   ├── __init__.py
│       │   └── translation.py        # Request/Response schemas
│       ├── services/
│       │   ├── __init__.py
│       │   └── helsinki_translator.py # Translation service
│       └── utils/
│           ├── __init__.py
│           ├── file_reader.py        # File reading utilities
│           └── language_map.py       # Language mapping utilities
│
├── frontend/                         # React Frontend Application
│   ├── package.json                 # Node.js dependencies
│   ├── tailwind.config.js           # Tailwind CSS configuration
│   ├── postcss.config.js            # PostCSS configuration
│   ├── public/
│   │   ├── index.html               # HTML entry point
│   │   ├── manifest.json
│   │   └── robots.txt
│   └── src/
│       ├── index.js                 # React entry point
│       ├── App.js                   # Main App component
│       ├── App.css                  # App styles
│       ├── index.css                # Global styles
│       ├── components/
│       │   └── translator.jsx       # Main translator component
│       └── services/
│           └── api.js               # API service client
│
└── README.md                        # This file
```

---

## 🔧 Prerequisites

Before you begin, ensure you have the following installed on your system:

### Backend Requirements
- **Python 3.8+** - [Download Python](https://www.python.org/downloads/)
- **pip** - Python package manager (usually comes with Python)
- **virtualenv** (optional but recommended) - For creating isolated Python environments

### Frontend Requirements
- **Node.js 14+** - [Download Node.js](https://nodejs.org/)
- **npm 6+** - Package manager (comes with Node.js)

### Verify Installation
```bash
# Check Python version
python3 --version

# Check pip version
pip3 --version

# Check Node.js version
node --version

# Check npm version
npm --version
```

---

## 📥 Installation Guide

Follow these step-by-step instructions to set up the application locally.

### Step 1: Clone the Repository

```bash
# Clone the project repository
git clone <repository-url>

# Navigate to the project directory
cd language_translator
```

### Step 2: Setup Backend Environment

#### Option A: Using Virtual Environment (Recommended)

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python3 -m venv venv

# Activate virtual environment
# On Linux/Mac:
source venv/bin/activate

# On Windows:
# venv\Scripts\activate
```

#### Option B: Without Virtual Environment

Skip the virtual environment creation and proceed to the next step.

#### Install Backend Dependencies

```bash
# Install required Python packages
pip install -r requirements.txt

# Verify installation
pip list
```

**What gets installed:**
- `fastapi` - Web framework for building APIs
- `uvicorn[standard]` - ASGI server for running FastAPI
- `python-dotenv` - Load environment variables from .env file
- `pydantic` - Data validation using Python type hints
- `pydantic-settings` - Settings management
- `python-multipart` - Handle file uploads
- `huggingface_hub` - Access HuggingFace models
- `langdetect` - Automatic language detection
- `PyPDF2` - PDF file processing

### Step 3: Setup Frontend Environment

```bash
# Navigate to frontend directory (from project root)
cd frontend

# Install Node.js dependencies
npm install

# Verify installation
npm list --depth=0
```

**Key Dependencies:**
- `react` - UI library
- `react-dom` - React DOM rendering
- `axios` - HTTP client
- `@mui/material` - Material Design components
- `tailwindcss` - Utility-first CSS framework

### Step 4: Environment Configuration

Create a `.env` file in the backend directory with necessary configurations:

```bash
# Navigate to backend directory
cd backend

# Create .env file
touch .env

# Edit .env file and add:
APP_NAME=Translator API
APP_VERSION=1.0.0
ENVIRONMENT=development
HF_TOKEN=your_huggingface_token_here
```

**Note:** Get your HuggingFace token from https://huggingface.co/settings/tokens

---

## ⚙️ Configuration

### Backend Configuration

Edit `backend/app/core/config.py` to modify settings:

```python
class Settings(BaseSettings):
    APP_NAME: str = "Translator API"          # Application name
    APP_VERSION: str = "1.0.0"               # API version
    ENVIRONMENT: str = "development"         # Environment type
    HF_TOKEN: str | None = None              # HuggingFace API token
```

### Frontend Configuration

The frontend is pre-configured to communicate with the backend API at `http://localhost:8000/api/v1`.

To change the API endpoint, edit `frontend/src/services/api.js`:

```javascript
const API_BASE_URL = 'http://localhost:8000/api/v1';
```

---

## 🚀 Running the Application

### Starting the Backend Server

```bash
# Navigate to backend directory
cd backend

# Activate virtual environment (if using one)
source venv/bin/activate  # Linux/Mac
# OR
venv\Scripts\activate     # Windows

# Start FastAPI server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

**Expected Output:**
```
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:     Application startup complete
```

**Server Endpoints:**
- API Documentation: http://localhost:8000/docs (Swagger UI)
- Alternative Docs: http://localhost:8000/redoc (ReDoc)
- Health Check: http://localhost:8000/health
- Root: http://localhost:8000/

### Starting the Frontend Server

```bash
# Navigate to frontend directory (from project root)
cd frontend

# Start React development server
npm start
```

**Expected Output:**
```
Compiled successfully!
You can now view frontend in the browser.
Local:            http://localhost:3000
```

The application will automatically open in your default browser at `http://localhost:3000`.

### Running Both Services (in Parallel)

**Terminal 1 - Backend:**
```bash
cd backend
source venv/bin/activate
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

---

## 📡 API Documentation

### Base URL
```
http://localhost:8000/api/v1
```

### Endpoints

#### 1. Translate Text

**Endpoint:** `POST /translate`

**Description:** Translate text from one language to another.

**Request Body:**
```json
{
  "text": "Hello, world!",
  "source_lang": "en",
  "target_lang": "es",
  "lang_pair": "en-es"
}
```

**Response (Success):**
```json
{
  "original_text": "Hello, world!",
  "translated_text": "¡Hola, mundo!",
  "source_language": "en",
  "target_language": "es",
  "confidence": 0.95
}
```

**Response (Error):**
```json
{
  "error": "Translation failed",
  "message": "Unsupported language pair"
}
```

#### 2. Translate File

**Endpoint:** `POST /file-translate`

**Description:** Upload and translate a PDF file.

**Request:** `multipart/form-data`
- `file`: PDF file to translate
- `target_lang`: Target language code

**Response (Success):**
```json
{
  "filename": "document.pdf",
  "original_pages": 5,
  "translated_pages": 5,
  "translations": [...]
}
```

#### 3. Health Check

**Endpoint:** `GET /health`

**Description:** Check API server health status.

**Response:**
```json
{
  "status": "healthy"
}
```

#### 4. Root/Home

**Endpoint:** `GET /`

**Description:** Get API information.

**Response:**
```json
{
  "message": "Translator API is running",
  "version": "1.0.0"
}
```

### Interactive API Testing

Use the Swagger UI for interactive API testing:
- Navigate to: http://localhost:8000/docs
- Click on endpoints to expand them
- Click "Try it out" to test the endpoint
- Provide required parameters and click "Execute"

---

## 👨‍💻 Development Workflow

### For Backend Development

1. **Create a new feature branch:**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes** in the backend code

3. **Test your changes:**
   ```bash
   # The server auto-reloads with --reload flag
   uvicorn app.main:app --reload
   ```

4. **Commit and push:**
   ```bash
   git add .
   git commit -m "feat: add new translation feature"
   git push origin feature/your-feature-name
   ```

### For Frontend Development

1. **Create a new feature branch:**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes** in the React components

3. **Test in development mode:**
   ```bash
   npm start
   # Changes auto-reload in browser
   ```

4. **Build for production:**
   ```bash
   npm run build
   # Creates optimized build in build/ directory
   ```

5. **Commit and push:**
   ```bash
   git add .
   git commit -m "feat: add new UI component"
   git push origin feature/your-feature-name
   ```

### Code Style Guidelines

- Follow PEP 8 for Python code
- Use consistent naming conventions
- Add docstrings to functions and classes
- Write meaningful commit messages
- Test your code before submitting

---

## 🐛 Troubleshooting

### Backend Issues

#### Issue: `ModuleNotFoundError: No module named 'fastapi'`
**Solution:**
```bash
# Install dependencies
pip install -r requirements.txt

# Verify installation
pip list | grep fastapi
```

#### Issue: Port 8000 already in use
**Solution:**
```bash
# Use a different port
uvicorn app.main:app --reload --port 8001

# Or kill the process using port 8000
# Linux/Mac:
lsof -ti:8000 | xargs kill -9

# Windows:
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

#### Issue: HuggingFace token not working
**Solution:**
1. Generate new token at https://huggingface.co/settings/tokens
2. Add token to `.env` file
3. Restart the server

### Frontend Issues

#### Issue: `npm ERR! code ENOENT`
**Solution:**
```bash
# Clear npm cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### Issue: Port 3000 already in use
**Solution:**
```bash
# Use a different port
PORT=3001 npm start

# Or kill the process using port 3000
# Linux/Mac:
lsof -ti:3000 | xargs kill -9

# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

#### Issue: API connection errors
**Solution:**
1. Verify backend is running on http://localhost:8000
2. Check CORS configuration in `backend/app/main.py`
3. Verify API endpoint in `frontend/src/services/api.js`

### General Issues

#### Issue: Virtual environment not activating
**Solution:**
```bash
# Try full path to activate script
source /full/path/to/venv/bin/activate

# Or recreate virtual environment
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

#### Issue: Dependencies version conflicts
**Solution:**
```bash
# Python
pip install --upgrade pip
pip install -r requirements.txt --force-reinstall

# Node.js
npm install --legacy-peer-deps
```

---

## 🤝 Contributing

We welcome contributions! Follow these guidelines:

### How to Contribute

1. **Fork the repository** on GitHub
2. **Create a feature branch:**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make your changes** and commit them:
   ```bash
   git commit -m 'feat: add amazing feature'
   ```
4. **Push to your fork:**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request** with a clear description

### Contribution Guidelines

- Write clear and descriptive commit messages
- Update documentation for new features
- Test your code thoroughly
- Follow existing code style and conventions
- Add comments for complex logic
- Keep pull requests focused on a single feature

### Reporting Bugs

When reporting bugs, please include:
- Description of the bug
- Steps to reproduce
- Expected behavior
- Actual behavior
- Environment details (OS, Python/Node version, etc.)

---

## 📞 Support & Questions

If you have questions or need help:

1. **Check existing issues** in the GitHub repository
2. **Review troubleshooting section** above
3. **Create a new issue** with detailed information
4. **Contact the development team** (add email/contact info)

---

## 📄 License

This project is licensed under the MIT License. See LICENSE file for details.

---

## 🎉 Getting Started Checklist

- [ ] Clone the repository
- [ ] Install Python 3.8+
- [ ] Install Node.js 14+
- [ ] Setup backend virtual environment
- [ ] Install backend dependencies
- [ ] Create `.env` file with configuration
- [ ] Install frontend dependencies
- [ ] Start backend server (port 8000)
- [ ] Start frontend server (port 3000)
- [ ] Visit http://localhost:3000 in browser
- [ ] Test translation functionality
- [ ] Read API documentation at http://localhost:8000/docs

---

## 🚀 Quick Start Summary

```bash
# Backend Setup
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
# Create .env file and add HF_TOKEN
uvicorn app.main:app --reload

# Frontend Setup (in new terminal)
cd frontend
npm install
npm start

# Visit http://localhost:3000
```

---

## 📝 Additional Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev/)
- [HuggingFace Transformers](https://huggingface.co/docs/transformers)
- [Tailwind CSS](https://tailwindcss.com/)
- [Material UI](https://mui.com/)

---

**Last Updated:** May 2026  
**Version:** 1.0.0  
**Status:** Active Development

Happy translating! 🌐
