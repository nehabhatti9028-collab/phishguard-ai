
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from urllib.parse import urlparse

from feature_extractor import extract_features


app = FastAPI(
    title="PhishGuard AI",
    description="AI-Based Phishing URL Detection and Risk Analysis",
    version="1.0.0",
)


# CORS: allow local development and deployed frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://resume-iq-kappa-seven.vercel.app",
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


class URLRequest(BaseModel):
    url: str = Field(min_length=3, max_length=2048)


def get_number(features, key, default=0):
    try:
        return float(features.get(key, default))
    except (TypeError, ValueError):
        return default


def calculate_risk(features):
    score = 0
    reasons = []

    if get_number(features, "has_https") == 0:
        score += 15
        reasons.append("HTTPS is not enabled")

    if get_number(features, "has_ip") == 1:
        score += 25
        reasons.append("URL uses an IP address")

    if get_number(features, "has_suspicious_keyword") == 1:
        score += 25
        reasons.append("Suspicious keyword detected")

    if get_number(features, "url_length") > 75:
        score += 15
        reasons.append("URL is unusually long")

    if get_number(features, "hostname_length") > 30:
        score += 10
        reasons.append("Hostname is unusually long")

    if get_number(features, "num_dots") > 3:
        score += 10
        reasons.append("Too many subdomains")

    if get_number(features, "num_slashes") > 5:
        score += 5
        reasons.append("URL contains many path segments")

    if get_number(features, "num_at") > 0:
        score += 15
        reasons.append("URL contains @ symbol")

    score = min(max(score, 0), 100)

    if score >= 60:
        status = "HIGH RISK"
        message = (
            "Multiple suspicious URL patterns were detected. "
            "This website may be unsafe."
        )

    elif score >= 30:
        status = "CAUTION"
        message = (
            "Some suspicious URL patterns were detected. "
            "Verify the website before continuing."
        )

    else:
        status = "SAFE"
        message = (
            "No major suspicious URL patterns were detected. "
            "The website appears relatively safe based on analyzed features."
        )

    return score, status, message, reasons


@app.get("/")
def home():
    return {
        "message": "Welcome to PhishGuard AI",
        "status": "Backend is running successfully",
    }


@app.get("/health")
def health_check():
    return {"status": "healthy"}


@app.post("/analyze")
def analyze_url(request: URLRequest):
    url = request.url.strip()

    if not url:
        raise HTTPException(
            status_code=400,
            detail="URL cannot be empty"
        )

    if any(char.isspace() for char in url):
        raise HTTPException(
            status_code=400,
            detail="URL must not contain spaces"
        )

    normalized_url = (
        url if url.startswith(("http://", "https://"))
        else "http://" + url
    )

    parsed = urlparse(normalized_url)

    if not parsed.hostname:
        raise HTTPException(
            status_code=400,
            detail="Please enter a valid website URL"
        )

    try:
        features = extract_features(url)

        score, status, message, reasons = calculate_risk(features)

        return {
            "success": True,
            "url": normalized_url,
            "score": score,
            "risk_score": score,
            "risk_probability": score,
            "status": status,
            "risk_level": status,
            "message": message,
            "reasons": reasons,
            "features": features,
        }

    except HTTPException:
        raise

    except Exception as error:
        print("ANALYZE ERROR:", str(error))

        raise HTTPException(
            status_code=500,
            detail="URL analysis failed"
        )


@app.post("/extract-features")
def extract_url_features(request: URLRequest):
    try:
        features = extract_features(request.url)

        return {
            "success": True,
            "url": request.url,
            "features": features,
        }

    except Exception as error:
        print("FEATURE EXTRACTION ERROR:", str(error))

        raise HTTPException(
            status_code=500,
            detail="Feature extraction failed"
        )
