const express = require("express");

const app = express();

app.use(express.json());

const APP_VERSION = process.env.APP_VERSION || "1.0.0";
const NODE_ENV = process.env.NODE_ENV || "development";

// Home Page
app.get("/", (_req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Node.js Demo App</title>

      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: Arial, sans-serif;
          background: #f4f7fb;
          color: #1e293b;
        }

        nav {
          background: #111827;
          color: white;
          padding: 22px 8%;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        nav h2 {
          color: #38bdf8;
        }

        nav span {
          color: #cbd5e1;
          font-size: 14px;
        }

        .hero {
          text-align: center;
          padding: 85px 20px;
          background: linear-gradient(135deg, #0f172a, #1e40af);
          color: white;
        }

        .hero h1 {
          font-size: 42px;
          margin-bottom: 20px;
        }

        .hero p {
          font-size: 17px;
          color: #dbeafe;
          line-height: 1.7;
        }

        .badge {
          display: inline-block;
          background: #064e3b;
          color: #6ee7b7;
          padding: 9px 18px;
          border-radius: 30px;
          margin-bottom: 25px;
          font-size: 13px;
        }

        .container {
          max-width: 1100px;
          margin: auto;
          padding: 55px 20px;
        }

        .section-title {
          text-align: center;
          margin-bottom: 35px;
        }

        .section-title h2 {
          font-size: 28px;
          margin-bottom: 10px;
        }

        .section-title p {
          color: #64748b;
        }

        .cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 22px;
        }

        .card {
          background: white;
          padding: 30px 25px;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.05);
          border: 1px solid #e2e8f0;
          transition: 0.3s;
        }

        .card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.08);
        }

        .card h3 {
          margin-bottom: 12px;
          color: #1e40af;
        }

        .card p {
          color: #64748b;
          line-height: 1.6;
          font-size: 14px;
        }

        .status {
          color: #059669;
          font-weight: bold;
        }

        .info {
          background: white;
          padding: 30px;
          margin-top: 35px;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
        }

        .info h2 {
          margin-bottom: 20px;
        }

        .info p {
          padding: 12px 0;
          border-bottom: 1px solid #e2e8f0;
          color: #475569;
        }

        footer {
          background: #111827;
          color: #cbd5e1;
          text-align: center;
          padding: 25px;
          margin-top: 40px;
          font-size: 14px;
        }

        @media (max-width: 600px) {
          .hero h1 {
            font-size: 30px;
          }

          nav {
            padding: 18px 5%;
          }
        }
      </style>
    </head>

    <body>

      <nav>
        <h2>Node.js App</h2>
        <span>DevOps Demo Project</span>
      </nav>

      <section class="hero">
        <div class="badge">● Application Running</div>

        <h1>Welcome to Node.js Demo App</h1>

        <p>
          A simple Node.js application built to demonstrate
          modern DevOps practices and deployment automation.
        </p>
      </section>

      <main class="container">

        <div class="section-title">
          <h2>Application Overview</h2>
          <p>Explore the application and its available services.</p>
        </div>

        <div class="cards">

          <div class="card">
            <h3>⚡ Node.js</h3>
            <p>
              Backend application powered by Node.js
              and Express framework.
            </p>
          </div>

          <div class="card">
            <h3>🐳 Docker</h3>
            <p>
              Containerized application ready for
              consistent deployment.
            </p>
          </div>

          <div class="card">
            <h3>🚀 CI/CD</h3>
            <p>
              Automated build and deployment
              using Jenkins pipeline.
            </p>
          </div>

          <div class="card">
            <h3>☁️ AWS EC2</h3>
            <p>
              Cloud deployment environment
              for running the application.
            </p>
          </div>

        </div>

        <div class="info">
          <h2>Application Information</h2>

          <p>
            Application:
            <strong>Node.js Demo App</strong>
          </p>

          <p>
            Version:
            <strong>${APP_VERSION}</strong>
          </p>

          <p>
            Environment:
            <strong>${NODE_ENV}</strong>
          </p>

          <p>
            Server Status:
            <span class="status">● Running</span>
          </p>
        </div>

      </main>

      <footer>
        <p>Node.js Demo App | DevOps Internship Project</p>
        <p>Built with Node.js and Express</p>
      </footer>

    </body>
    </html>
  `);
});

// Health Check API
app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "healthy"
  });
});

// Application Information API
app.get("/api/info", (_req, res) => {
  res.status(200).json({
    app: "nodejs-demo-app",
    environment: NODE_ENV,
    version: APP_VERSION
  });
});

module.exports = app;
