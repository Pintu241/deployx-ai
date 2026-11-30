resource "aws_security_group" "database" {
  name        = "deployx-database-sg"
  description = "Allow database and SSH access from the app instance"
  vpc_id      = aws_vpc.deployx.id

  ingress {
    description     = "PostgreSQL from app"
    from_port       = 5432
    to_port         = 5432
    protocol        = "tcp"
    security_groups = [aws_security_group.deployx_ssh.id]
  }

  ingress {
    description     = "SSH from app instance"
    from_port       = 22
    to_port         = 22
    protocol        = "tcp"
    security_groups = [aws_security_group.deployx_ssh.id]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = {
    Name = "deployx-database-sg"
  }
}

resource "aws_instance" "database" {
  ami                         = "ami-0a951420c495183dc"
  instance_type               = "t2.micro"
  subnet_id                   = aws_subnet.private_a.id
  vpc_security_group_ids      = [aws_security_group.database.id]
  key_name                    = aws_key_pair.deployx.key_name
  associate_public_ip_address = false

  root_block_device {
    volume_size = 8
    volume_type = "gp3"
  }

  tags = {
    Name = "deployx-postgresql"
  }
}