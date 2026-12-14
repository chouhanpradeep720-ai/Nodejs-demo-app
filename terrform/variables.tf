variable "container_name" {
  description = "Docker container name"
  type        = string
  default     = "nodejs-demo-container"
}

variable "container_port" {
  description = "Node.js application port"
  type        = number
  default     = 3000
}

variable "image_name" {
  description = "Docker image name"
  type        = string
  default     = "nodejs-demo-app"
}
