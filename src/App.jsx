
import { useState } from "react";
import "./App.css";

const API_URL = "https://phishguard-ai-x4js.onrender.com";

const suspiciousWords = [
  "login",
  "verify",
  "verification",
  "secure",
  "account",
  "update",
  "password",
  "signin",
  "bank",
  "wallet",
  "confirm",
  "free",
  "bonus",
];

function calculateRisk(url, features = {}) {
  const value = url.trim().toLowerCase();

  let score = 0;

  const suspicious = suspiciousWords.some((word) =>
    value.includes(word)
  );

  const hasIP =
    /^(https?:\/\/)?(\d{1,3}\.){3}\d{1,3}/.test(value);

  const hasAt = value.includes("@");

  const longURL = value.length > 75;

  const manyDots =
    (value.match(/\./g) || []).length > 3;

  const manySlashes =
    (value.match(/\//g) || []).length > 5;

  const noHttps =
    !value.startsWith("https://");

  if (suspicious) score += 25;
  if (hasIP) score += 30;
  if (hasAt) score += 20;
  if (longURL) score += 10;
  if (manyDots) score += 10;
  if (manySlashes) score += 5;
  if (noHttps) score += 5;

  if (
    Number(features.has_suspicious_keyword) === 1
  ) {
    score += 20;
  }

  if (Number(features.has_ip) === 1) {
    score += 20;
  }

  return Math.min(100, Math.round(score));
}

function getRisk(score) {
  if (score >= 60) {
    return {
      label: "HIGH RISK",
      type: "danger",
      text:
        "Multiple suspicious indicators detected.",
    };
  }

  if (score >= 30) {
    return {
      label: "MEDIUM RISK",
      type: "warning",
      text:
        "Some suspicious characteristics detected.",
    };
  }

  return {
    label: "LOW RISK",
    type: "safe",
    text:
      "No major phishing indicators detected.",
  };
}

function formatFeature(name) {
  return name
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) =>
      letter.toUpperCase()
    );
}

export default function App() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const analyzeURL = async () => {
    if (!url.trim()) {
      setError("Please enter a URL first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch(
        `${API_URL}/analyze`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            url: url.trim(),
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Backend error");
      }

      const data = await response.json();

      const features = data.features || {};

      const score = calculateRisk(
        url,
        features
      );

      setResult({
        url: data.url || url,
        features,
        score,
        risk: getRisk(score),
      });
    } catch (err) {
      console.error("SCAN ERROR:", err);

      setError(
        "Unable to connect to the security server. Please try again in a moment."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      analyzeURL();
    }
  };

  const newScan = () => {
    setUrl("");
    setResult(null);
    setError("");
  };

  return (
    <div className="app">

      <div className="grid-bg"></div>

      <div className="ambient-glow"></div>

      {/* ================= NAVBAR ================= */}

      <nav className="navbar">

        <div className="brand">

          <div className="brand-mark">
            <span>◈</span>
          </div>

          <div className="brand-text">

            <h2>
              PHISHGUARD<span>AI</span>
            </h2>

            <small>
              THREAT INTELLIGENCE
            </small>

          </div>

        </div>

        <div className="nav-links">

          <a href="#scanner">
            SCANNER
          </a>

          <a href="#technology">
            TECHNOLOGY
          </a>

          <a href="#about">
            ABOUT
          </a>

        </div>

        <div className="online">

          <i></i>

          ENGINE ONLINE

        </div>

      </nav>


      {/* ================= HERO ================= */}

      <main className="hero">

        {/* LEFT CONTENT */}

        <div className="hero-content">

          <div className="eyebrow">

            <span></span>

            AI POWERED CYBERSECURITY

          </div>


          <h1>
            Detect the
            <br />
            <em>threat.</em>
          </h1>


          <p className="hero-description">

            Analyze suspicious URLs using intelligent
            phishing detection and advanced security
            indicators.

          </p>


          {/* SCANNER */}

          <div
            className="scanner"
            id="scanner"
          >

            <div className="scanner-header">

              <span>
                URL SECURITY SCANNER
              </span>

              <b>
                01
              </b>

            </div>


            <div className="input-box">

              <div className="input-icon">
                ↗
              </div>


              <input
                type="text"
                value={url}
                onChange={(event) =>
                  setUrl(event.target.value)
                }
                onKeyDown={handleKeyDown}
                placeholder="Enter website URL..."
              />


              <button
                onClick={analyzeURL}
                disabled={loading}
              >

                {loading ? (
                  <>
                    SCANNING
                    <span className="loader"></span>
                  </>
                ) : (
                  <>
                    SCAN URL
                    <span>→</span>
                  </>
                )}

              </button>

            </div>


            <div className="scanner-footer">

              <span>
                ● SECURE CONNECTION
              </span>

              <span>
                ENTER ↵ TO SCAN
              </span>

            </div>

          </div>


          {/* ERROR */}

          {error && (
            <div className="error-message">

              <b>!</b>

              {error}

            </div>
          )}


          {/* STATS */}

          <div className="stats">

            <div>

              <strong>
                AI
              </strong>

              <span>
                DETECTION ENGINE
              </span>

            </div>


            <div>

              <strong>
                08+
              </strong>

              <span>
                URL SIGNALS
              </span>

            </div>


            <div>

              <strong>
                24/7
              </strong>

              <span>
                SECURITY READY
              </span>

            </div>

          </div>

        </div>


        {/* ================= LEOPARD ================= */}

        <div className="leopard-area">

          <div className="leopard-glow"></div>


          <div className="orbit orbit-one"></div>

          <div className="orbit orbit-two"></div>


          <img
            src="/leopard.jpg"
            alt="PhishGuard AI Leopard"
            className="leopard"
          />


          <div className="image-blend"></div>


          <div className="scan-line"></div>


          {/* TARGET ANALYSIS */}

          <div className="target-analysis">

            <span className="target-dot"></span>

            <div>

              <small>
                TARGET
              </small>

              <strong>
                ANALYSIS
              </strong>

            </div>

          </div>


          {/* EYE CROSSHAIR */}

          <div className="target">

            <span></span>

          </div>


          {/* THREAT */}

          <div className="hud hud-one">

            <span>
              THREAT
            </span>

            <strong>
              ANALYSIS
            </strong>

            <i></i>

          </div>


          {/* AI CORE */}

          <div className="hud hud-two">

            <span>
              AI CORE
            </span>

            <strong>
              ACTIVE
            </strong>

            <i></i>

          </div>


          {/* SECURITY */}

          <div className="hud hud-three">

            <span>
              SECURITY
            </span>

            <strong>
              LOCKED
            </strong>

            <i></i>

          </div>


          <div className="vertical-text">

            PHISHGUARD / 2026

            <br />

            THREAT MONITOR

            <br />

            <b>
              ACTIVE
            </b>

          </div>

        </div>

      </main>


      {/* ================= RESULT ================= */}

      {result && (

        <section className="result-section">

          <div className="result-top">

            <div>

              <span>
                02 / ANALYSIS REPORT
              </span>

              <h2>
                Security{" "}
                <em>
                  assessment.
                </em>
              </h2>

            </div>


            <div
              className={`risk-badge ${result.risk.type}`}
            >

              <i></i>

              {result.risk.label}

            </div>

          </div>


          <div className="target-url">

            <span>
              SCANNED TARGET
            </span>

            <strong>
              {result.url}
            </strong>

          </div>


          <div className="result-grid">

            {/* SCORE */}

            <div className="score-card">

              <span className="card-title">
                THREAT SCORE
              </span>


              <div
                className="score-ring"
                style={{
                  "--score":
                    `${result.score * 3.6}deg`,
                }}
              >

                <div>

                  <strong>
                    {result.score}
                  </strong>

                  <small>
                    /100
                  </small>

                </div>

              </div>


              <h3
                className={result.risk.type}
              >
                {result.risk.label}
              </h3>


              <p>
                {result.risk.text}
              </p>

            </div>


            {/* SIGNALS */}

            <div className="signals-card">

              <div className="signals-header">

                <div>

                  <span>
                    URL INTELLIGENCE
                  </span>

                  <h3>
                    Detected signals
                  </h3>

                </div>


                <strong>
                  {Object.keys(
                    result.features
                  ).length}
                </strong>

              </div>


              <div className="signals">

                {Object.entries(
                  result.features
                ).map(
                  ([key, value]) => (

                    <div
                      className="signal"
                      key={key}
                    >

                      <div>

                        <i></i>

                        {formatFeature(key)}

                      </div>

                      <strong>
                        {String(value)}
                      </strong>

                    </div>

                  )
                )}

              </div>

            </div>

          </div>


          <button
            className="new-scan"
            onClick={newScan}
          >
            + NEW SCAN
          </button>

        </section>

      )}


      {/* ================= TECHNOLOGY ================= */}

      <section
        className="technology"
        id="technology"
      >

        <div className="section-heading">

          <span>
            03 / TECHNOLOGY
          </span>

          <h2>

            Intelligence behind

            <br />

            the{" "}

            <em>
              shield.
            </em>

          </h2>

        </div>


        <div className="tech-grid">

          <article>

            <span className="number">
              01
            </span>

            <div className="tech-icon">
              ◈
            </div>

            <h3>
              URL Analysis
            </h3>

            <p>
              Extracts structural characteristics
              from suspicious website URLs.
            </p>

          </article>


          <article>

            <span className="number">
              02
            </span>

            <div className="tech-icon">
              ◎
            </div>

            <h3>
              Threat Detection
            </h3>

            <p>
              Identifies phishing indicators and
              suspicious URL patterns.
            </p>

          </article>


          <article>

            <span className="number">
              03
            </span>

            <div className="tech-icon">
              ⌁
            </div>

            <h3>
              Risk Intelligence
            </h3>

            <p>
              Converts security signals into a
              simple threat assessment.
            </p>

          </article>

        </div>

      </section>


      {/* ================= FOOTER ================= */}

      <footer id="about">

        <div className="footer-logo">
          PHISHGUARD<span>AI</span>
        </div>

        <p>
          AI-BASED PHISHING URL DETECTION
        </p>

        <span>
          v1.0.0
        </span>

      </footer>

    </div>
  );
}
