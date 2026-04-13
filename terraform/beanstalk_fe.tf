resource "aws_elastic_beanstalk_application" "frontend_app" {
  name = "travel-memories-frontend"
}

resource "aws_elastic_beanstalk_application_version" "frontend_v1" {
  name        = "version-${aws_s3_object.frontend_zip.key}"
  application = aws_elastic_beanstalk_application.frontend_app.name
  bucket      = aws_s3_bucket.deploy_packages.id
  key         = aws_s3_object.frontend_zip.key
}

resource "aws_elastic_beanstalk_environment" "frontend_env" {
  name                = "travel-memories-frontend-env"
  application         = aws_elastic_beanstalk_application.frontend_app.name
  solution_stack_name = "64bit Amazon Linux 2023 v4.12.1 running Docker"
  version_label = aws_elastic_beanstalk_application_version.frontend_v1.name

  setting {
    namespace = "aws:autoscaling:launchconfiguration"
    name      = "IamInstanceProfile"
    value     = "aws-elasticbeanstalk-ec2-role"
  }

  setting {
    namespace = "aws:elasticbeanstalk:environment"
    name      = "ServiceRole"
    value     = "aws-elasticbeanstalk-service-role"
  }

  setting {
    namespace = "aws:autoscaling:launchconfiguration"
    name      = "InstanceType"
    value     = "t3.micro"
  }

  setting {
    namespace = "aws:ec2:vpc"
    name      = "AssociatePublicIpAddress"
    value     = "true"
  }
}

output "frontend_url" {
  value = "http://${aws_elastic_beanstalk_environment.frontend_env.endpoint_url}"
}