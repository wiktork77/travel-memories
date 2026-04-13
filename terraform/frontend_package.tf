resource "local_file" "frontend_environment_file" {
  filename = "${path.module}/../webapp/src/environments/environment.ts"

  content  = <<-EOT
export const environment = {
  cognito: {
    userPoolId: '${aws_cognito_user_pool.travel_memories_user_pool.id}',
    userPoolClientId: '${aws_cognito_user_pool_client.client.id}',
  },
  api: {
    url: 'http://${aws_elastic_beanstalk_environment.backend_env.endpoint_url}'
  }
};
  EOT
}

resource "local_file" "frontend_dockerfile" {
  content  = file("${path.module}/../webapp/Dockerfile")
  filename = "${path.module}/../deploy_package/frontend/Dockerfile"
}

resource "null_resource" "angular_build" {
  depends_on = [local_file.frontend_environment_file]

  provisioner "local-exec" {
    command = "cd /d ${path.module}/../webapp/ && ng build --configuration production"
  }
}


resource "null_resource" "finalize_deploy_frontend_package" {
  depends_on = [
    null_resource.angular_build,
    local_file.frontend_dockerfile
  ]

  provisioner "local-exec" {
    interpreter = ["PowerShell", "-Command"]
    command = "cd ..; Copy-Item -Path 'webapp/dist' -Destination 'deploy_package/frontend' -Recurse -Force"
  }

  provisioner "local-exec" {
    when    = destroy
    interpreter = ["PowerShell", "-Command"]
    command = <<EOT
        if (Test-Path '../deploy_package/frontend/dist') { Remove-Item -Path '../deploy_package/frontend/dist' -Recurse -Force }

        if (Test-Path '../frontend-deploy.zip') { Remove-Item -Path '../frontend-deploy.zip' -Force }
      EOT
  }
}

data "archive_file" "zip_frontend" {
  type        = "zip"
  source_dir  = "${path.module}/../deploy_package/frontend"
  output_path = "${path.module}/../frontend-deploy.zip"

  depends_on = [
    null_resource.finalize_deploy_frontend_package,
  ]
}
