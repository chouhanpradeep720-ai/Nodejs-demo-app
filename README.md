# Node.js Demo App

A Node.js application built with Express.js to demonstrate DevOps practices, including Git version control, Docker containerization, CI/CD automation, and AWS EC2 deployment.

## Project Overview

This project demonstrates how to develop, containerize, automate, and deploy a Node.js application using modern DevOps tools.

The application provides a simple web dashboard along with REST API endpoints for application health and information.

## Features

- Modern and responsive web dashboard.
- REST API endpoints.
- Application health check.
- Application version management.
- Docker containerization.
- Jenkins CI/CD integration.
- GitHub Actions workflow.
- AWS EC2 deployment support.

## Technology Stack

| Category | Technology |
|---|---|
| Backend | Node.js |
| Framework | Express.js |
| Version Control | Git |
| Code Repository | GitHub |
| Containerization | Docker |
| CI/CD | Jenkins, GitHub Actions |
| Container Registry | Docker Hub |
| Cloud Platform | AWS |
| Deployment | AWS EC2 |

## Architecture

```text
             Developer
                 |
                 v
             Git Push
                 |
                 v
           GitHub Repository
                 |
                 v
               Jenkins
                 |
          Install Dependencies
                 |
                 v
             Run Tests
                 |
                 v
            Docker Build
                 |
                 v
           Docker Hub Push
                 |
                 v
            SSH Connection
                 |
                 v
              AWS EC2
                 |
                 v
          Docker Container
                 |
                 v
          Node.js Application
                 |
                 v
             Port 3000
```

## Project Structure

```text
nodejs-demo-app/
│
├── .github/
│   └── workflows/
│       └── main.yml
│
├── src/
│   ├── app.js
│   └── server.js
│
├── test/
│   └── app.test.js
│
├── .dockerignore
├── .gitignore
├── Dockerfile
├── Jenkinsfile
├── package.json
├── package-lock.json
└── README.md
```

## Prerequisites

Make sure the following tools are installed:

- Node.js 20+
- npm
- Git
- Docker
- Jenkins (for Jenkins pipeline)
- AWS EC2 instance (for cloud deployment)

## 1. Clone Repository

```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/nodejs-demo-app.git

cd nodejs-demo-app
```

## 2. Install Dependencies

```bash
npm install
```

## 3. Run Application Locally

```bash
npm start
```

Open your browser:

```text
http://localhost:3000
```

## 4. Application API Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/` | GET | Application homepage |
| `/health` | GET | Application health check |
| `/api/info` | GET | Application information |

### Health Check

```bash
curl http://localhost:3000/health
```

Expected response:

```json
{
  "status": "healthy"
}
```

### Application Information

```bash
curl http://localhost:3000/api/info
```

Expected response:

```json
{
  "app": "nodejs-demo-app",
  "environment": "development",
  "version": "1.0.0"
}
```

## 5. Run Tests

Execute automated tests:

```bash
npm test
```

## 6. Docker Build and Run

Build Docker image:

```bash
docker build -t nodejs-demo-app:local .
```

Run Docker container:

```bash
docker run -d \
  --name nodejs-demo-app \
  -p 3000:3000 \
  nodejs-demo-app:local
```

Check running containers:

```bash
docker ps
```

Check application:

```bash
curl http://localhost:3000/health
```

Stop container:

```bash
docker stop nodejs-demo-app
```

Remove container:

```bash
docker rm nodejs-demo-app
```

## 7. Jenkins CI/CD Pipeline

This project includes a Jenkinsfile to automate the CI/CD process.

### Pipeline Stages

1. Checkout source code from GitHub.
2. Install Node.js dependencies.
3. Validate application code.
4. Run application tests.
5. Build Docker image.
6. Push Docker image to Docker Hub.
7. Deploy application to AWS EC2 using SSH.

### Jenkins Credentials

The following credentials are configured in Jenkins:

| Credential ID | Purpose |
|---|---|
| `dockerhub-creds` | Docker Hub authentication |
| `aws-ec2-key` | EC2 SSH private key |
| `ec2-host` | EC2 public IP |

Sensitive credentials are managed through Jenkins Credentials Store.

## 8. AWS EC2 Deployment

The application can be deployed on an AWS EC2 Ubuntu instance.

### Deployment Process

1. Connect to EC2 using SSH.
2. Pull the Docker image from Docker Hub.
3. Stop the existing application container.
4. Remove the old container.
5. Start the new Docker container.

Example Docker commands:

```bash
docker pull YOUR_DOCKERHUB_USERNAME/nodejs-demo-app:latest

docker stop nodejs-demo-app || true

docker rm nodejs-demo-app || true

docker run -d \
  --name nodejs-demo-app \
  --restart unless-stopped \
  -p 3000:3000 \
  YOUR_DOCKERHUB_USERNAME/nodejs-demo-app:latest
```

Access the application:

```text
http://YOUR_EC2_PUBLIC_IP:3000
```

## 9. Git Branching Strategy

This project follows a Git branching workflow.

| Branch | Purpose |
|---|---|
| `main` | Stable application code |
| `dev` | Development changes |
| `feature/*` | New feature development |

Feature branches are merged into the development branch through Pull Requests. Tested changes are then merged into the main branch.

## 10. Git Tags

Git tags are used to identify application versions.

Example:

```bash
git tag -a v1.0.0 -m "First stable release"

git push origin v1.0.0
```

## 11. Security Practices

- Store sensitive information in environment variables.
- Never commit `.env` files.
- Use Jenkins Credentials Store for pipeline secrets.
- Use Docker Hub access tokens instead of account passwords.
- Restrict SSH access to trusted sources.
- Avoid exposing unnecessary EC2 ports.

## Learning Outcomes

Through this project, the following DevOps concepts are demonstrated:

- Git and GitHub version control.
- Branching and Pull Request workflows.
- Node.js application development.
- Docker image building and container management.
- Jenkins CI/CD pipeline automation.
- GitHub Actions workflow automation.
- Docker Hub image management.
- AWS EC2 deployment using SSH.
- Application health monitoring.

## License

This project is licensed under the MIT License.