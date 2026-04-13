resource "null_resource" "java_build" {
  provisioner "local-exec" {
    command = "cd /d ${path.module}/.. && mvn clean package -DskipTests"
  }
}

resource "local_file" "backend_dockerfile" {
  content  = file("${path.module}/../Dockerfile")
  filename = "${path.module}/../deploy_package/backend/Dockerfile"
}

resource "null_resource" "finalize_deploy_backend_package" {
  depends_on = [
    null_resource.java_build,
    local_file.backend_dockerfile
  ]

  provisioner "local-exec" {
    interpreter = ["PowerShell", "-Command"]
    command     = <<EOT
    cd ..
      mkdir -Force 'deploy_package/backend/target'

      Copy-Item -Path 'target/*.jar' -Destination 'deploy_package/backend/target/app.jar' -Force

      if (Test-Path '.platform') {
          Copy-Item -Path '.platform' -Destination 'deploy_package/backend/' -Recurse -Force
      }
  EOT
  }


  provisioner "local-exec" {
    when    = destroy
    interpreter = ["PowerShell", "-Command"]
    command = <<EOT
        if (Test-Path '../deploy_package/backend/target') { Remove-Item -Path '../deploy_package/backend/target' -Recurse -Force }

        if (Test-Path '../backend-deploy.zip') { Remove-Item -Path '../backend-deploy.zip' -Force }
      EOT
  }
}

data "archive_file" "zip_backend" {
  type        = "zip"
  source_dir  = "${path.module}/../deploy_package/backend"
  output_path = "${path.module}/../backend-deploy.zip"

  depends_on = [
    null_resource.finalize_deploy_backend_package,
  ]
}