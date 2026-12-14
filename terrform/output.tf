output "container_id" {
  description = "Docker container ID"
  value       = docker_container.node_app.id
}

output "container_name" {
  description = "Docker container name"
  value       = docker_container.node_app.name
}

output "application_url" {
  description = "Node.js application URL"
  value       = "http://localhost:3000"
}
