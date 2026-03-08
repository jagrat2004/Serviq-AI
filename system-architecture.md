# System Architecture Documentation

## Overview
ServiqAI is a web-based platform that allows users to create and embed customizable AI-powered customer support chatbots on their websites. The system provides a dashboard for configuring chatbot knowledge and business details, with seamless integration via a simple embed script.

## Technology Stack

### Frontend
- **Framework**: Next.js 16.1.4 with App Router
- **UI Library**: React 19.2.3
- **Language**: TypeScript 5.x
- **Styling**: Tailwind CSS 4.x
- **Animations**: Motion (Framer Motion) 12.29.0
- **Fonts**: Geist Sans and Geist Mono (Google Fonts)

### Backend
- **Runtime**: Next.js API Routes (Node.js)
- **Database**: MongoDB with Mongoose 9.1.5
- **Authentication**: ScaleKit SDK 2.1.9 (SAML/OAuth provider)
- **AI Service**: Google Generative AI (@google/genai 1.38.0)
- **HTTP Client**: Axios 1.13.3

### Development Tools
- **Build Tool**: Next.js built-in
- **Linting**: ESLint 9.x with Next.js configuration
- **Type Checking**: TypeScript
- **Package Manager**: npm
- **CSS Processing**: PostCSS with Tailwind

## System Components

### 1. Authentication System
- **Provider**: ScaleKit for enterprise SSO
- **Session Management**: HTTP-only cookies with access tokens
- **Middleware**: Route protection for dashboard access
- **Routes**:
  - `/api/auth/login` - Initiates OAuth flow
  - `/api/auth/callback` - Handles OAuth callback and token storage
  - `/api/auth/logout` - Clears session cookies

### 2. User Interface Components
- **HomeClient**: Landing page with features, login/logout, navigation
- **DashboardClient**: Settings management interface
- **DeveloperClient**: Developer portfolio page
- **EmbedClient**: Embed code generator and preview

### 3. API Layer
- **Settings API** (`/api/settings`):
  - POST: Create/update chatbot settings
  - POST `/api/settings/get`: Retrieve settings for owner
- **Chat API** (`/api/chat`):
  - POST: Process customer messages and generate AI responses
  - CORS enabled for cross-origin embed requests

### 4. Database Layer
- **Connection**: Cached Mongoose connection for Next.js edge compatibility
- **Schema**: Single Settings collection for chatbot configuration
- **Environment**: Requires `MONGODB_URL` environment variable

### 5. AI Integration
- **Model**: Google Gemini 2.5-flash
- **Functionality**: Generates contextual responses based on business knowledge
- **Prompt Engineering**: Structured prompts with business information and customer questions
- **Environment**: Requires `GEMINI_API_KEY`

### 6. Embed System
- **Script**: `public/chatBot.js` - Self-contained embeddable JavaScript
- **Features**:
  - Floating chat button
  - Expandable chat interface
  - Real-time message exchange
  - Owner-specific configuration via data attributes
- **Styling**: Inline CSS for cross-site compatibility

## Data Flow

### User Registration/Login
1. User clicks "Login" → Redirected to ScaleKit OAuth
2. ScaleKit callback → Access token stored in HTTP-only cookie
3. Middleware validates session for protected routes

### Chatbot Configuration
1. User logs in → Access dashboard
2. User fills business details and knowledge base
3. Data saved to MongoDB via Settings API
4. Settings retrieved and displayed in dashboard

### Chatbot Embedding
1. User generates embed code with owner ID
2. Code pasted on external website
3. Script loads and initializes chat interface
4. Customer messages sent to `/api/chat` with owner ID
5. API fetches settings from DB and generates AI response using Gemini
6. Response displayed in chat interface

## Environment Variables
- `MONGODB_URL`: MongoDB connection string
- `SCALEKIT_ENVIRONMENT_URL`: ScaleKit environment URL
- `SCALEKIT_CLIENT_ID`: ScaleKit OAuth client ID
- `SCALEKIT_CLIENT_SECRET`: ScaleKit OAuth client secret
- `NEXT_PUBLIC_APP_URL`: Public application URL
- `GEMINI_API_KEY`: Google AI API key

## Deployment Architecture
- **Platform**: Vercel (recommended for Next.js)
- **Database**: MongoDB Atlas or self-hosted MongoDB
- **Static Assets**: Served from `/public` directory
- **API Routes**: Serverless functions on Vercel
- **Environment**: Production and development configurations

## Security Considerations
- HTTP-only cookies for session management
- CORS headers for embed API
- Input validation on API endpoints
- Secure token storage with ScaleKit
- Owner-based data isolation

## Performance Optimizations
- Cached database connections
- Client-side routing with Next.js
- Optimized fonts and assets
- Lazy loading of components
- Efficient MongoDB queries with indexing on ownerId

## Scalability
- Serverless API routes scale automatically
- MongoDB handles concurrent connections
- AI responses cached implicitly through prompt structure
- Static asset CDN delivery