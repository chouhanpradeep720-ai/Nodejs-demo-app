# Node.js Demo App — GitHub Actions CI/CD

A small Express.js application used to demonstrate an automated CI/CD pipeline with GitHub Actions, Docker, and DockerHub.

## Architecture

```text
Developer
   |
   | git push (main)
   v
GitHub Repository
   |
   v
GitHub Actions
   |
   +--> Install dependencies --> Run tests
   |
   +--> Build Docker image --> Push image to DockerHub
                                  |
                                  v
                         Ubuntu deployment server
                                  |
                                  v
                         Docker container :3000
```

## Project structure

```text
nodejs-demo-app/
├── .github/
│   └── workflows/
│       └── main.yml
├── src/
│   ├── app.js
│   └── server.js
├── test/
│   └── app.test.js
├── .dockerignore
├── .gitignore
├── Dockerfile
├── package.json
└── README.md
```

## 1. Run locally

Requirements: Node.js 20+ and npm.

```bash
npm install
npm test
npm start
```

Open these endpoints:

- `http://localhost:3000/`
- `http://localhost:3000/health`
- `http://localhost:3000/api/info`

## 2. Build and run with Docker

```bash
docker build -t nodejs-demo-app:local .
docker run --rm -p 3000:3000 nodejs-demo-app:local
```

Test it:

```bash
curl http://localhost:3000/health
```

## 3. Push the project to GitHub

Create a GitHub repository named `nodejs-demo-app`, then run:

```bash
git init
git add .
git commit -m "Add Node.js app and CI/CD pipeline"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/nodejs-demo-app.git
git push -u origin main
```

## 4. Configure GitHub Actions secrets

In your GitHub repository, open **Settings → Secrets and variables → Actions → New repository secret**.

Add these secrets:

| Secret | Value |
|---|---|
| `DOCKERHUB_USERNAME` | Your DockerHub username |
| `DOCKERHUB_TOKEN` | DockerHub access token (not your account password) |
| `DEPLOY_HOST` | Public IP or DNS name of your Ubuntu server |
| `DEPLOY_USER` | SSH username on that server |
| `DEPLOY_SSH_KEY` | Private SSH key for that server |

Create a DockerHub access token from DockerHub account settings and give it read/write access to the repository.

**Important:** Never commit tokens, passwords, or private SSH keys to Git.

## 5. Prepare the deployment server

The deployment target for this sample is an Ubuntu server/VM reachable over SSH. Install Docker on it and ensure:

- The SSH user can run Docker commands.
- The server allows inbound TCP port `3000` (or place a reverse proxy such as Nginx in front of it).
- GitHub-hosted runners can reach the server over SSH.
- The DockerHub image is public, or the server is configured to authenticate to DockerHub before pulling.

For a production environment, prefer a restricted SSH key, firewall allowlists, HTTPS through a reverse proxy, and a managed deployment platform.

## 6. How the workflow works

Workflow file: `.github/workflows/main.yml`

- **Trigger:** Push to `main`, pull request targeting `main`, or manual run.
- **Test job:** Checks out code, installs Node.js dependencies, and runs automated tests.
- **Build and push job:** Runs only after tests pass and only for push/manual events. Builds the Docker image and pushes `latest` plus the commit-SHA tag to DockerHub.
- **Deploy job:** Connects to the Ubuntu server through SSH, pulls the latest image, replaces the old container, starts the new container, and checks `/health`.

A pull request runs tests but does not publish or deploy an image.

## 7. Verify deployment

After a successful workflow run, visit:

```text
http://YOUR_SERVER_PUBLIC_IP:3000/health
```

Expected response:

```json
{"status":"healthy"}
```

The home endpoint returns JSON containing the welcome message and application version.

## Troubleshooting

- **DockerHub login failed:** Check `DOCKERHUB_USERNAME` and `DOCKERHUB_TOKEN`.
- **SSH connection failed:** Check `DEPLOY_HOST`, `DEPLOY_USER`, `DEPLOY_SSH_KEY`, and the server firewall.
- **Permission denied for Docker:** Add the deployment user to the Docker group, then reconnect; alternatively configure a safe sudo-based deployment command.
- **Health check failed:** Check `docker logs nodejs-demo-app` on the server and verify port `3000`.
- **No deployment job on pull request:** This is intentional; pull requests run tests only.

## Learning outcomes

- Understand Continuous Integration and Continuous Deployment.
- Create a GitHub Actions workflow using YAML.
- Run automated Node.js tests.
- Build Docker images in CI.
- Publish images to DockerHub.
- Deploy a container to a remote Ubuntu server over SSH.

## License

MIT
