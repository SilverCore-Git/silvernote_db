# SilverNote Admin Dashboard

A modern, dark-themed admin dashboard for managing notes and tags with authentication.

## Authentication

The admin dashboard is protected with a unique password-based authentication system.

### Default Password
- **Default Admin Password**: `SilverNote2026`

### Configure Custom Password

To set a custom admin password, create a `.env.local` file in the project root:

```bash
ADMIN_PASSWORD=your_custom_password_here
```

Or update your `.env` file:

```env
ADMIN_PASSWORD=your_secure_password
MONGODB_URI=mongodb://localhost:27017
MONGODB_DB=silvernote
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### How Authentication Works

1. **Login Flow**: Navigate to `/login` and enter the admin password
2. **Token Storage**: Successfully authenticated users get a token stored in `localStorage`
3. **Protected Routes**: The `/admin` section requires valid authentication
4. **Automatic Redirect**: Unauthenticated users are automatically redirected to `/login`
5. **Logout**: Click the logout button in the admin sidebar to clear session

### API Endpoints

#### POST `/api/auth/login`
Authenticate with the admin password.

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"password":"SilverNote2026"}'
```

Response (success):
```json
{
  "success": true,
  "token": "base64_encoded_token",
  "message": "Login successful"
}
```

Response (failure):
```json
{
  "success": false,
  "error": "Invalid password"
}
```

#### GET `/api/auth/check`
Check authentication status (server-side).

#### POST `/api/auth/check`
Logout and clear authentication (server-side).

## Features

- 🔐 Password-protected admin access
- 🎨 Modern dark theme with orange accents
- 📝 Note management with UUID tracking
- 🏷️ Tag management and organization
- 🔧 Moderation tools with bulk operations
- 📊 System statistics and analytics
- 🏥 System health monitoring
- 📖 Built-in documentation

## Project Structure

```
app/
├── login/              # Login page
├── admin/             # Protected admin section
│   ├── notes/        # Note management
│   ├── tags/         # Tag management
│   ├── tools/        # Moderation tools
│   ├── stats/        # Statistics
│   ├── health/       # System health
│   └── docs/         # Documentation
├── api/
│   ├── auth/         # Authentication endpoints
│   ├── notes/        # Note API endpoints
│   ├── tags/         # Tag API endpoints
│   └── stats/        # Statistics endpoint
└── layout.tsx        # Root layout with auth provider
```

## Getting Started

### Installation

```bash
npm install
```

### Configuration

1. Create a `.env.local` file with your configuration:

```env
ADMIN_PASSWORD=your_password_here
MONGODB_URI=mongodb://localhost:27017
MONGODB_DB=silvernote
```

2. Start the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser
4. Navigate to [http://localhost:3000/admin](http://localhost:3000/admin)
5. You'll be redirected to [http://localhost:3000/login](http://localhost:3000/login)
6. Enter your admin password to log in

## Security Notes

- Passwords are transmitted over HTTPS (in production)
- Tokens are stored in `httpOnly` cookies on the server
- Tokens expire after 24 hours
- Always use a strong, unique password in production
- Keep `ADMIN_PASSWORD` secure and never commit it to version control

## Theme

The dashboard features a modern dark theme with:

- **Primary Background**: #121212
- **Secondary Background**: #1E1E1E
- **Text Color**: #FFFFFF
- **Primary Accent**: #F28C28 (Orange)

All colors are defined as CSS custom properties for easy customization.

## Support

For issues or questions, please refer to the documentation available at `/admin/docs` within the dashboard.