# DeployX AI

DeployX AI is a full-stack deployment monitoring dashboard. It uses a React and Vite frontend, an Express and PostgreSQL backend, Docker Compose for local/container deployment, and Terraform to provision the AWS infrastructure.

## Features

- React dashboard for deployment and application status
- Express REST API for health checks and deployment data
- PostgreSQL connectivity health endpoint
- Nginx reverse proxy for frontend and backend routing
- Docker and Docker Compose support
- AWS infrastructure provisioned with Terraform
- Jenkins and monitoring security groups
- Public application tier and private PostgreSQL tier

## Architecture

```text
Browser
   |
   | HTTP :80
   v
Nginx (frontend container)
   |-- /            -> React application
   `-- /api/*       -> backend:5000
                            |
                            v
                     Express API :5000
                            |
                            v
                     PostgreSQL database
```

AWS resources include a VPC with public and private subnets, an internet gateway, a NAT gateway, EC2 instances for the application, PostgreSQL, Jenkins, and monitoring, plus security groups that control access.

## Project Structure

```text
deployx-ai/
├── backend/                 # Express API and PostgreSQL client
│   ├── Dockerfile
│   ├── package.json
│   └── server.js
├── frontend/                # React/Vite dashboard
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   └── src/
├── terraform/               # AWS infrastructure configuration
│   ├── main.tf
│   ├── vpc.tf
│   ├── ec2.tf
│   ├── database.tf
│   ├── security.tf
│   └── ci_monitoring.tf
├── docker-compose.yml
└── Readme.md
```

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | Checks whether the backend API is running |
| GET | `/api/db-health` | Tests PostgreSQL connectivity |
| GET | `/api/deployments` | Returns recent deployment records |

## Environment Variables

Create a `.env` file in the project root for Docker Compose. Do not commit database passwords or credentials.

```dotenv
DB_HOST=<postgresql-host>
DB_PORT=5432
DB_NAME=<database-name>
DB_USER=<database-user>
DB_PASSWORD=<database-password>
```

The backend reads these values when it creates the PostgreSQL connection pool.

## Run with Docker Compose

### Prerequisites

- Docker
- Docker Compose
- A reachable PostgreSQL instance

### Start the application

```bash
docker compose up --build
```

Open:

- Dashboard: `http://localhost`
- Backend health: `http://localhost/api/health`
- Database health: `http://localhost/api/db-health`
- Deployments: `http://localhost/api/deployments`

### Stop the application

```bash
docker compose down
```

## Run Locally Without Docker

### Backend

```bash
cd backend
npm install
npm start
```

The API listens on port `5000`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Vite prints the local development URL in the terminal. The frontend currently assumes its API is available through `/api`.

## AWS Infrastructure

### Prerequisites

- Terraform 1.x
- AWS CLI configured with valid credentials
- An SSH public key at `~/.ssh/deployx-key.pub`

Initialize and review the infrastructure:

```bash
cd terraform
terraform init
terraform plan
terraform apply
```

Destroy the infrastructure when it is no longer needed:

```bash
cd terraform
terraform destroy
```

Before applying infrastructure, review the hard-coded AWS region, AMI ID, instance types, SSH CIDR, and key configuration in the Terraform files. Keep AWS credentials and Terraform state outside source control.

## Docker Images

- Backend: Node.js 22 with the Express API
- Frontend: Node.js 22 build stage, then Nginx for static hosting

The Nginx configuration proxies requests under `/api/` to `http://backend:5000/api/` on the Compose network.

## Development Status

The dashboard currently contains sample deployment records. Infrastructure, monitoring, and log views are UI placeholders and can be connected to AWS, Prometheus, Grafana, or an external deployment system in future updates.

## License

No license has been specified for this project.
