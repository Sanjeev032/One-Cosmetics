# Environment Configuration

Create a `.env` file in the `backend/` directory with the following variables:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# MongoDB Configuration
# Local MongoDB:
MONGODB_URI=mongodb://localhost:27017/one-cosmetics

# MongoDB Atlas (Cloud):
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/one-cosmetics

# CORS Configuration
CORS_ORIGIN=http://localhost:8000

# API Configuration
API_VERSION=v1
```

## Setup Instructions

1. Copy this template to `.env`:
   ```bash
   cp ENV_SETUP.md .env
   # Then edit .env with your actual values
   ```

2. **For Local MongoDB:**
   - Install MongoDB locally
   - Start MongoDB service
   - Use: `mongodb://localhost:27017/one-cosmetics`

3. **For MongoDB Atlas (Cloud):**
   - Create account at https://www.mongodb.com/cloud/atlas
   - Create a cluster
   - Get connection string
   - Replace username, password, and cluster URL
   - Use: `mongodb+srv://username:password@cluster.mongodb.net/one-cosmetics`

4. **CORS Origin:**
   - Set to your frontend URL
   - For local development: `http://localhost:8000`
   - For production: `https://yourdomain.com`

## Important Notes

- Never commit `.env` file to version control
- `.env` is already in `.gitignore`
- Use different values for development and production
- Keep MongoDB credentials secure

