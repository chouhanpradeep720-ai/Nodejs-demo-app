output "container_id" {
  value = docker_container.node_app.id
}

output "container_name" {
  value = docker_container.node_app.name
}

output "application_url" {
  value = "http://localhost:${var.container_port}"
}
