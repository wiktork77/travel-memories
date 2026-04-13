resource "aws_security_group" "rds_sg" {
  lifecycle {
    create_before_destroy = true
  }

  name_prefix = "travel-memories-rds-sg-"

#  name        = "travel-memories-rds-sg"
  vpc_id      = data.aws_vpc.default.id

  ingress {
    from_port   = 5432
    to_port     = 5432
    protocol    = "tcp"
    security_groups = [aws_security_group.backend_sg.id]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

resource "aws_db_instance" "travel_db" {
  allocated_storage    = 20
  max_allocated_storage = 100
  db_name              = "travel_memories"
  engine               = "postgres"
  engine_version       = "18.1"
  instance_class       = "db.t3.micro"

  username             = "postgres"
  password             = "password"

  parameter_group_name = "default.postgres18"
  skip_final_snapshot  = true
  publicly_accessible  = false

  vpc_security_group_ids = [aws_security_group.rds_sg.id]

  tags = {
    Name = "TravelMemoriesDB"
  }
}

output "rds_endpoint" {
  value = aws_db_instance.travel_db.endpoint
}
