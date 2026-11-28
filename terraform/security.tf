resource "aws_security_group" "deployx_ssh" {
  name        = "deployx-ssh"
  description = "Allow SSH inbound traffic"
  vpc_id      = aws_vpc.deployx.id
  ingress {
    description = "SSH from my current ip"
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["128.185.168.207/32"]
  }
  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
  tags = {
    Name = "deployx-ssh-sg"
  }
}