resource "aws_key_pair" "deployx" {
  key_name   = "deployx-key"
  public_key = file(pathexpand("~/.ssh/deployx-key.pub"))

  tags = {
    Name = "deployx-key"
  }
}


resource "aws_instance" "app" {
  ami                         = "ami-0a951420c495183dc"
  instance_type               = "t2.micro"
  subnet_id                   = aws_subnet.public_a.id
  vpc_security_group_ids      = [aws_security_group.deployx_ssh.id]
  key_name                    = aws_key_pair.deployx.key_name
  associate_public_ip_address = true
  root_block_device {
    volume_size = 8
    volume_type = "gp3"
  }
  tags = {
    Name = "Deployx-AI"
  }
}