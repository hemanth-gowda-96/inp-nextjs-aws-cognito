# NextAuth Cognito Integration with Go Backend

A full-stack authentication system integrating Next.js 14 with AWS Cognito for authentication and a Go Fiber backend for API services.

## 🚀 Features

- ✅ **AWS Cognito Authentication** - Secure OAuth 2.0 login flow
- ✅ **Automatic Token Refresh** - Seamless session management without re-login
- ✅ **Protected Routes** - Server-side session validation
- ✅ **Go Backend API** - Lightweight Fiber service with Bearer token validation
- ✅ **TypeScript** - Full type safety across the application
- ✅ **Modern UI** - Glassmorphism design with animations

## 📋 Prerequisites

- Node.js 18+ and npm
- Go 1.25+
- AWS Cognito User Pool configured with:
  - App Client with Client Secret
  - OAuth 2.0 flows enabled
  - Refresh token enabled

## 🛠️ Setup

### 1. Clone and Install Dependencies

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
go mod download
```

### 2. Configure Environment Variables

Create `.env.local` in the project root:

```bash
cp .env.local.example .env.local
```

Fill in your Cognito credentials:

```env
COGNITO_CLIENT_ID=your_client_id
COGNITO_CLIENT_SECRET=your_client_secret
COGNITO_ISSUER=https://cognito-idp.{region}.amazonaws.com/{user-pool-id}
NEXTAUTH_SECRET=your_random_secret_key
NEXTAUTH_URL=http://localhost:3000
```

### 3. Run the Application

**Terminal 1 - Frontend:**
```bash
npm run dev
```

**Terminal 2 - Backend:**
```bash
cd backend
go run main.go
```

Visit `http://localhost:3000` to see the application.

## 🏗️ Architecture

### Frontend (Next.js 14)
- **Framework**: Next.js 14 with App Router
- **Auth**: NextAuth.js with Cognito provider
- **Styling**: CSS Modules with custom design system
- **API Client**: Axios for backend communication

### Backend (Go Fiber)
- **Framework**: Fiber v2
- **Port**: 8080
- **Auth**: Bearer token validation
- **CORS**: Enabled for frontend access

### Authentication Flow

```
┌──────────┐      ┌──────────┐      ┌─────────┐      ┌──────────┐
│  Browser │─────▶│ NextAuth │─────▶│ Cognito │─────▶│ Go API   │
│          │◀─────│          │◀─────│         │◀─────│          │
└──────────┘      └──────────┘      └─────────┘      └──────────┘
    │                  │                  │                │
    │  1. Sign In      │                  │                │
    │─────────────────▶│                  │                │
    │                  │  2. OAuth Flow   │                │
    │                  │─────────────────▶│                │
    │                  │  3. Tokens       │                │
    │                  │◀─────────────────│                │
    │  4. Session      │                  │                │
    │◀─────────────────│                  │                │
    │                  │                  │                │
    │  5. API Call     │                  │                │
    │─────────────────▶│                  │                │
    │                  │  6. Bearer Token │                │
    │                  │─────────────────────────────────▶│
    │                  │  7. User Data    │                │
    │                  │◀─────────────────────────────────│
    │  8. Response     │                  │                │
    │◀─────────────────│                  │                │
```

## 🔐 Token Management

### Access Token
- **Lifetime**: 1 hour (default)
- **Purpose**: API authorization
- **Storage**: Encrypted httpOnly cookie
- **Refresh**: Automatic before expiration

### Refresh Token
- **Lifetime**: 30 days (configurable in Cognito)
- **Purpose**: Obtain new access tokens
- **Storage**: Encrypted httpOnly cookie
- **Security**: Never exposed to client JavaScript

### Security Features
- ✅ httpOnly cookies (XSS protection)
- ✅ Encrypted JWT (with NEXTAUTH_SECRET)
- ✅ Secure flag in production (HTTPS only)
- ✅ SameSite attribute (CSRF protection)

## 📁 Project Structure

```
.
├── backend/
│   ├── main.go              # Go Fiber server
│   ├── go.mod
│   └── go.sum
├── src/
│   ├── app/
│   │   ├── api/auth/[...nextauth]/
│   │   │   └── route.ts     # NextAuth API route
│   │   ├── signin/
│   │   │   └── page.tsx     # Sign-in page
│   │   ├── page.tsx         # Dashboard (protected)
│   │   └── layout.tsx       # Root layout
│   ├── components/
│   │   ├── ui.tsx           # Reusable UI components
│   │   ├── AuthProvider.tsx # Session provider wrapper
│   │   ├── LogoutButton.tsx # Client logout component
│   │   └── TestBackendButton.tsx # API test component
│   └── lib/
│       └── auth.ts          # NextAuth configuration
├── .env.local               # Environment variables (gitignored)
├── .env.local.example       # Environment template
└── tsconfig.json            # TypeScript configuration
```

## 🔌 API Endpoints

### Backend API

#### Get User Info
```http
GET http://localhost:8080/api/auth-services/v2/auth/get-userinfo
Authorization: Bearer <access_token>
```

**Response:**
```json
{
  "id": "123",
  "email": "user@example.com",
  "name": "John Doe",
  "role": "admin"
}
```

## 🧪 Testing

### Test Authentication Flow
1. Navigate to `http://localhost:3000`
2. Click "Sign In with Cognito"
3. Authenticate with your Cognito credentials
4. You'll be redirected to the dashboard

### Test Backend Integration
1. On the dashboard, click "Test Backend API"
2. The button will:
   - Retrieve your access token
   - Call the Go backend
   - Display the response

### Test Token Refresh
1. Wait for the access token to expire (1 hour)
2. Click "Test Backend API" again
3. Token will auto-refresh transparently
4. API call succeeds without re-login

## 🚀 Production Deployment

### Frontend (Vercel/AWS)
```bash
npm run build
npm start
```

### Backend (Docker)
```dockerfile
FROM golang:1.25-alpine
WORKDIR /app
COPY backend/ .
RUN go build -o main .
CMD ["./main"]
```

### Environment Variables for Production
- Set `NEXTAUTH_URL` to your production domain
- Use strong `NEXTAUTH_SECRET` (generate with `openssl rand -base64 32`)
- Configure Cognito callback URLs for production domain

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [NextAuth.js Documentation](https://next-auth.js.org)
- [AWS Cognito Documentation](https://docs.aws.amazon.com/cognito/)
- [Go Fiber Documentation](https://docs.gofiber.io)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📝 License

This project is open source and available under the MIT License.
