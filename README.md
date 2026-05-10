# Full Stack Application

A modern full-stack application with Spring Boot backend, Flask AI microservice, and React frontend.

## Architecture

```
your-project-folder/
├── backend/          <- Spring Boot REST API
├── ai-service/       <- Flask AI microservice  
├── frontend/         <- React + Vite frontend
├── docker-compose.yml
├── .env.example
└── README.md
```

## Services

### Backend (Spring Boot)
- **Port**: 8080
- **Framework**: Spring Boot 3.x
- **Database**: PostgreSQL with Flyway migrations
- **Cache**: Redis
- **Security**: Spring Security with JWT
- **Mail**: Spring Mail

### AI Service (Flask)
- **Port**: 5000
- **Framework**: Flask
- **AI Provider**: Groq API
- **Purpose**: AI-powered features and microservices

### Frontend (React + Vite)
- **Port**: 3000
- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS
- **State Management**: React Context/Redux Toolkit

## Quick Start

### Prerequisites
- Docker and Docker Compose
- Node.js 18+ (for local development)
- Java 17+ (for local development)
- Python 3.11+ (for local development)

### Using Docker Compose (Recommended)

1. Copy environment file:
   ```bash
   cp .env.example .env
   ```

2. Start all services:
   ```bash
   docker-compose up -d
   ```

3. Access the application:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8080
   - AI Service: http://localhost:5000

### Local Development

#### Backend
```bash
cd backend
./mvnw spring-boot:run
```

#### AI Service
```bash
cd ai-service
pip install -r requirements.txt
python app.py
```

#### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Environment Variables

See `.env.example` for all required environment variables:
- Database connection details
- Redis configuration
- JWT secrets
- Groq API key
- Mail configuration

## API Documentation

- Backend Swagger UI: http://localhost:8080/swagger-ui.html
- AI Service endpoints: http://localhost:5000/docs

## Database Migrations

Database migrations are managed with Flyway. New migrations should be placed in:
```
backend/src/main/resources/db/migration/
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
