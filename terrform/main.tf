resource "docker_image" "node_app" {
  name = "nodejs-demo-app:latest"

  build {
    context = ".."
  }
}

resource "docker_container" "node_app" {
  name  = "nodejs-demo-container"
  image = docker_image.node_app.image_id

  ports {
    internal = 3000
    external = 3000
  }

  restart = "unless-stopped"
}
