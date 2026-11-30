resource "aws_vpc" "deployx" {
  cidr_block           = "10.0.0.0/16"
  enable_dns_support   = true
  enable_dns_hostnames = true
  tags = {
    Name = "deployx-vpc"
  }
}

#internet gateway for vpc
resource "aws_internet_gateway" "deployx" {
  vpc_id = aws_vpc.deployx.id
  tags = {
    Name = "deployx-igw"
  }
}
resource "aws_subnet" "public_a" {
  vpc_id                  = aws_vpc.deployx.id
  cidr_block              = "10.0.1.0/24"
  availability_zone       = "us-east-1a"
  map_public_ip_on_launch = true
  tags = {
    Name = "deployx-public-a"
  }
}

resource "aws_subnet" "public_b" {
  vpc_id                  = aws_vpc.deployx.id
  cidr_block              = "10.0.2.0/24"
  availability_zone       = "us-east-1b"
  map_public_ip_on_launch = true
  tags = {
    Name = "deployx-public-b"
  }
}


resource "aws_subnet" "private_a" {
  vpc_id            = aws_vpc.deployx.id
  cidr_block        = "10.0.11.0/24"
  availability_zone = "us-east-1a"
  tags = {
    Name = "deployx-private-a"
  }
}

resource "aws_subnet" "private_b" {
  vpc_id            = aws_vpc.deployx.id
  cidr_block        = "10.0.12.0/24"
  availability_zone = "us-east-1b"
  tags = {
    Name = "deployx-private-b"
  }
}

resource "aws_route_table" "public" {
  vpc_id = aws_vpc.deployx.id
  tags = {
    Name = "deployx-public-rt"
  }
}

resource "aws_route" "public" {
  route_table_id         = aws_route_table.public.id
  destination_cidr_block = "0.0.0.0/0"
  gateway_id             = aws_internet_gateway.deployx.id
}

resource "aws_route_table_association" "public_a" {
  subnet_id      = aws_subnet.public_a.id
  route_table_id = aws_route_table.public.id
}

resource "aws_route_table_association" "public_b" {
  subnet_id      = aws_subnet.public_b.id
  route_table_id = aws_route_table.public.id
}


resource "aws_route_table" "private" {
  vpc_id = aws_vpc.deployx.id
  tags = {
    Name = "deployx-private-rt"
  }
}

resource "aws_route_table_association" "private_a" {
  subnet_id      = aws_subnet.private_a.id
  route_table_id = aws_route_table.private.id
}

resource "aws_route_table_association" "private_b" {
  subnet_id      = aws_subnet.private_b.id
  route_table_id = aws_route_table.private.id
}
// nat gateway connections
resource "aws_eip" "nat" {
  domain = "vpc"
  tags = {
    Name = "Deployx-nat-eip"
  }
}
resource "aws_nat_gateway" "deployx" {
  allocation_id = aws_eip.nat.id
  subnet_id     = aws_subnet.public_a.id
  depends_on    = [aws_internet_gateway.deployx]
  tags = {
    Name = "deployx-nat"
  }
}

resource "aws_route" "private_nat" {
  route_table_id         = aws_route_table.private.id
  destination_cidr_block = "0.0.0.0/0"
  nat_gateway_id         = aws_nat_gateway.deployx.id
}