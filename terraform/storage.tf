resource "random_id" "bucket_suffix" {
  byte_length = 4
}

resource "aws_s3_bucket" "deploy_packages" {
  bucket = "travel-memories-deploy-${random_id.bucket_suffix.hex}"
}

resource "aws_s3_bucket" "user_photos" {
  bucket        = "travel-memories-photos-${random_id.bucket_suffix.hex}"
  force_destroy = true
}

resource "aws_s3_bucket_public_access_block" "user_photos_block" {
  bucket = aws_s3_bucket.user_photos.id

  block_public_acls       = false
  block_public_policy     = false
  ignore_public_acls      = false
  restrict_public_buckets = false
}

resource "aws_s3_bucket_policy" "allow_public_read" {
  bucket = aws_s3_bucket.user_photos.id

  depends_on = [aws_s3_bucket_public_access_block.user_photos_block]

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid       = "PublicReadGetObject"
        Effect    = "Allow"
        Principal = "*"
        Action    = "s3:GetObject"
        Resource  = "${aws_s3_bucket.user_photos.arn}/*"
      },
    ]
  })
}

resource "aws_s3_bucket_cors_configuration" "user_photos_cors" {
  bucket = aws_s3_bucket.user_photos.id

  cors_rule {
    allowed_headers = ["*"]
    allowed_methods = ["GET", "PUT", "POST"]
    allowed_origins = [
      "http://${aws_elastic_beanstalk_environment.frontend_env.cname}",
      "https://${aws_elastic_beanstalk_environment.frontend_env.cname}"
    ]
#    expose_headers  = ["ETag"]
    max_age_seconds = 3000
  }
}

output "deploy_bucket_name" {
  value = aws_s3_bucket.deploy_packages.id
}

output "photos_bucket_name" {
  value = aws_s3_bucket.user_photos.id
}

resource "aws_s3_object" "backend_zip" {
  bucket = aws_s3_bucket.deploy_packages.id

  key    = "backend_v${formatdate("YYYYMMDDhhmmss", timestamp())}.zip"
  source = "${path.module}/../backend-deploy.zip"

  depends_on = [data.archive_file.zip_backend]
}

resource "aws_s3_object" "frontend_zip" {
  bucket = aws_s3_bucket.deploy_packages.id

  key    = "frontend_v${formatdate("YYYYMMDDhhmmss", timestamp())}.zip"
  source = "${path.module}/../frontend-deploy.zip"

  depends_on = [data.archive_file.zip_frontend]
}

output "backend_s3_key" {
  value = aws_s3_object.backend_zip.key
}

output "frontend_s3_key" {
  value = aws_s3_object.frontend_zip.key
}