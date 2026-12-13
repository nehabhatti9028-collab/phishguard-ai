# 🛡️ PhishGuard AI

### AI-Based Phishing URL Detection and Risk Analysis

PhishGuard AI is a cybersecurity web application designed to analyze URLs and identify potential phishing threats using URL feature extraction and machine learning techniques.

It provides users with a simple interface to scan a URL and view its security risk, extracted features, and threat signals.

---

## ✨ Features

- 🔍 Phishing URL Detection
- 🤖 Machine Learning-based Analysis
- 📊 URL Feature Extraction
- 🛡️ Threat & Risk Analysis
- ⚡ Fast URL Scanning
- 🌐 HTTPS & IP Detection
- 🚨 Suspicious Keyword Detection
- 📱 Responsive Cybersecurity UI

---

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- JavaScript
- CSS
- Axios

**Backend**
- Python
- FastAPI
- Uvicorn

**Machine Learning**
- Scikit-learn
- NumPy
- Pandas

---

## ⚙️ How It Works

1. User enters a URL.
2. Frontend sends the URL to the backend.
3. FastAPI extracts security-related URL features.
4. The features are analyzed for suspicious characteristics.
5. PhishGuard AI calculates the risk level.
6. Results are displayed through the cybersecurity dashboard.

---

## 🔍 URL Analysis

The application analyzes multiple URL characteristics, including:

- URL Length
- Hostname Length
- Number of Dots
- Number of Slashes
- HTTPS Usage
- IP Address Detection
- Suspicious Keywords
- Other URL-based security indicators

---

## 🚀 Run Locally

### Backend

```bash
cd backend
py -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
