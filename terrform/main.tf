resource "docker_image" "node_app" {
  name = "${var.image_name}:latest"

  build {
    context = ".."
  }
}

resource "docker_container" "node_app" {
  name  = var.container_name
  image = docker_image.node_app.image_id

  ports {
    internal = var.container_port
    external = var.container_port
  }

  restart = "unless-stopped"
}
