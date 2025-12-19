# MongoDB Setup Guide — Quick Start

## The Problem
You're seeing: `connect ECONNREFUSED 127.0.0.1:27017`

This means MongoDB is not running locally. Let's fix it!

## Solution: Use MongoDB Atlas (Cloud - Free)

### Step 1: Create MongoDB Atlas Account

1. Go to: https://www.mongodb.com/cloud/atlas
2. Click **"Try Free"** or **"Sign Up"**
3. Sign up with Google/GitHub or email
4. Verify your email

### Step 2: Create a Free Cluster

1. After login, click **"Build a Database"**
2. Choose **FREE** tier (M0)
3. Select **Cloud Provider**: AWS (or your preference)
4. Choose **Region**: Closest to you
5. Click **"Create"**
6. Wait 3-5 minutes for cluster to be created

### Step 3: Create Database User

1. Go to **"Database Access"** (left sidebar)
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication
4. Create username and password (save these!)
5. Set privileges: **"Atlas Admin"**
6. Click **"Add User"**

### Step 4: Configure Network Access

1. Go to **"Network Access"** (left sidebar)
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (for development)
   - Or add your specific IP
4. Click **"Confirm"**

### Step 5: Get Connection String

1. Go back to **"Database"** (left sidebar)
2. Click **"Connect"** on your cluster
3. Choose **"Connect your application"**
4. Select **"Node.js"** and version **"5.5 or later"**
5. Copy the connection string

It looks like:
```
mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

### Step 6: Update .env File

1. Open `backend/.env`
2. Replace the `MONGODB_URI` line with:

```env
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/one-cosmetics?retryWrites=true&w=majority
```

**Important:**
- Replace `YOUR_USERNAME` with your database username
- Replace `YOUR_PASSWORD` with your database password
- Replace `cluster0.xxxxx.mongodb.net` with your actual cluster URL
- Keep `/one-cosmetics` at the end (database name)

### Step 7: Restart Server

```powershell
npm run dev
```

The server should now connect successfully! ✅

## Alternative: Install Local MongoDB

If you prefer local MongoDB:

1. **Download MongoDB:**
   - Windows: https://www.mongodb.com/try/download/community
   - Install MongoDB Community Server

2. **Start MongoDB Service:**
   ```powershell
   # MongoDB usually starts automatically as a Windows service
   # Or start manually:
   net start MongoDB
   ```

3. **Verify it's running:**
   ```powershell
   # Test connection
   mongosh
   ```

4. **Keep .env as is:**
   ```
   MONGODB_URI=mongodb://localhost:27017/one-cosmetics
   ```

## Troubleshooting

### "Authentication failed"
- Check username/password in connection string
- Make sure special characters are URL-encoded

### "Network access denied"
- Go to Network Access in Atlas
- Add your IP address or allow from anywhere

### "Invalid connection string"
- Make sure connection string format is correct
- Check for typos in username/password

### Still having issues?
- Check MongoDB Atlas cluster status (should be green)
- Verify database user exists
- Check network access settings
- Review connection string format

## Quick Test

Once connected, you should see:
```
MongoDB Connected: cluster0.xxxxx.mongodb.net
Server running in development mode on port 3000
```

Then test: http://localhost:3000/api/health

---

**Need help?** MongoDB Atlas has great documentation and support!

