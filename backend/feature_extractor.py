
import re
from urllib.parse import urlparse

SUSPICIOUS_KEYWORDS = [
    "login",
    "verify",
    "verification",
    "account",
    "update",
    "secure",
    "bank",
    "signin",
    "password",
    "confirm",
]


def extract_features(url: str):
    url = url.strip()

    if not url.startswith(("http://", "https://")):
        url = "http://" + url

    parsed = urlparse(url)

    hostname = parsed.hostname or ""
    hostname = hostname.lower()
    path = parsed.path.lower()

    features = {
        "url_length": len(url),
        "hostname_length": len(hostname),
        "path_length": len(path),
        "num_dots": url.count("."),
        "num_hyphens": url.count("-"),
        "num_slashes": url.count("/"),
        "num_at": url.count("@"),
        "num_question_marks": url.count("?"),
        "num_equal": url.count("="),
        "num_ampersand": url.count("&"),
        "has_https": int(parsed.scheme == "https"),
        "has_ip": int(
            bool(
                re.fullmatch(
                    r"\d{1,3}(\.\d{1,3}){3}",
                    hostname
                )
            )
        ),
        "has_suspicious_keyword": int(
            any(
                keyword in url.lower()
                for keyword in SUSPICIOUS_KEYWORDS
            )
        ),
        "num_subdomains": max(0, hostname.count(".") - 1),
    }

    return features
