# One — Backend API

Clean, minimal RESTful API for the One cosmetic website.

## Features

- ✅ Product Management (CRUD-ready, read-only for frontend)
- ✅ Product Reviews System
- ✅ Newsletter Subscription
- ✅ Health Check Endpoint
- ✅ Centralized Error Handling
- ✅ MongoDB Integration
- ✅ CORS Enabled
- ✅ Environment Configuration

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database (via Mongoose)
- **dotenv** - Environment configuration
- **CORS** - Cross-origin resource sharing

## Project Structure

```
backend/
├── config/
│   └── database.js          # MongoDB connection
├── controllers/
│   ├── productController.js # Product logic
│   ├── reviewController.js  # Review logic
│   └── newsletterController.js # Newsletter logic
├── middleware/
│   ├── errorHandler.js      # Error handling
│   └── notFound.js          # 404 handler
├── models/
│   ├── Product.js           # Product schema
│   ├── Review.js            # Review schema
│   └── Newsletter.js        # Newsletter schema
├── routes/
│   ├── productRoutes.js     # Product endpoints
│   ├── reviewRoutes.js      # Review endpoints
│   ├── newsletterRoutes.js  # Newsletter endpoints
│   └── healthRoutes.js      # Health check
├── scripts/
│   └── seedProducts.js      # Database seeding
├── .env.example             # Environment template
├── .gitignore              # Git ignore rules
├── package.json            # Dependencies
├── server.js               # Main server file
└── README.md               # This file
```

## Installation

1. **Install Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Configure Environment**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` with your configuration:
   ```env
   PORT=3000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/one-cosmetics
   CORS_ORIGIN=http://localhost:8000
   API_VERSION=v1
   ```

3. **Start MongoDB**
   ```bash
   # Using MongoDB locally
   mongod
   
   # Or use MongoDB Atlas (cloud)
   # Update MONGODB_URI in .env
   ```

4. **Seed Database (Optional)**
   ```bash
   node scripts/seedProducts.js
   ```

5. **Start Server**
   ```bash
   # Development (with nodemon)
   npm run dev
   
   # Production
   npm start
   ```

## API Endpoints

### Products

#### Get All Products
```
GET /api/products
```

**Query Parameters:**
- `featured` (boolean) - Filter featured products
- `category` (string) - Filter by category

**Response:**
```json
{
  "success": true,
  "count": 6,
  "data": [
    {
      "id": "...",
      "name": "Essential Serum",
      "shortDescription": "Minimal ingredients. Maximum results.",
      "price": 48,
      "imageUrl": "...",
      "category": "serum",
      "isFeatured": true,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

#### Get Single Product
```
GET /api/products/:id
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "...",
    "name": "Essential Serum",
    ...
  }
}
```

### Reviews

#### Create Review
```
POST /api/reviews
```

**Request Body:**
```json
{
  "productId": "product_id_here",
  "rating": 5,
  "comment": "Amazing product!"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "...",
    "productId": "...",
    "rating": 5,
    "comment": "Amazing product!",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

#### Get Product Reviews
```
GET /api/reviews/:productId
```

**Response:**
```json
{
  "success": true,
  "count": 3,
  "averageRating": 4.7,
  "data": [
    {
      "id": "...",
      "productId": "...",
      "rating": 5,
      "comment": "...",
      "createdAt": "..."
    }
  ]
}
```

### Newsletter

#### Subscribe
```
POST /api/newsletter
```

**Request Body:**
```json
{
  "email": "user@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Successfully subscribed to newsletter",
  "data": {
    "id": "...",
    "email": "user@example.com",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Health Check

#### Get API Status
```
GET /api/health
```

**Response:**
```json
{
  "success": true,
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "database": {
    "status": "connected",
    "connected": true
  },
  "environment": "development"
}
```

## Product Categories

- `skincare`
- `cleanser`
- `moisturizer`
- `serum`
- `treatment`
- `other`

## Error Handling

All errors follow a consistent format:

```json
{
  "success": false,
  "message": "Error message here",
  "error": "Detailed error (development only)"
}
```

**Common Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `409` - Conflict (duplicate)
- `500` - Server Error

## Database Models

### Product
- `name` (String, required)
- `shortDescription` (String, required)
- `price` (Number, required)
- `imageUrl` (String, required)
- `category` (String, enum, required)
- `isFeatured` (Boolean, default: false)
- `createdAt` (Date, auto)
- `updatedAt` (Date, auto)

### Review
- `productId` (ObjectId, ref: Product, required)
- `rating` (Number, 1-5, required)
- `comment` (String, required)
- `createdAt` (Date, auto)
- `updatedAt` (Date, auto)

### Newsletter
- `email` (String, unique, required)
- `createdAt` (Date, auto)
- `updatedAt` (Date, auto)

## Development

### Running in Development Mode
```bash
npm run dev
```
Uses `nodemon` for auto-restart on file changes.

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `NODE_ENV` | Environment | `development` |
| `MONGODB_URI` | MongoDB connection string | Required |
| `CORS_ORIGIN` | Allowed CORS origin | `*` |
| `API_VERSION` | API version | `v1` |

## Testing API Endpoints

### Using cURL

```bash
# Get all products
curl http://localhost:3000/api/products

# Get featured products
curl http://localhost:3000/api/products?featured=true

# Get single product
curl http://localhost:3000/api/products/PRODUCT_ID

# Create review
curl -X POST http://localhost:3000/api/reviews \
  -H "Content-Type: application/json" \
  -d '{"productId":"PRODUCT_ID","rating":5,"comment":"Great product!"}'

# Subscribe to newsletter
curl -X POST http://localhost:3000/api/newsletter \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com"}'

# Health check
curl http://localhost:3000/api/health
```

### Using Postman

Import the endpoints and test:
1. Create a new collection
2. Add requests for each endpoint
3. Test with sample data

## Production Deployment

1. **Set Environment Variables**
   ```bash
   NODE_ENV=production
   MONGODB_URI=your_production_mongodb_uri
   CORS_ORIGIN=https://yourdomain.com
   ```

2. **Install Production Dependencies**
   ```bash
   npm install --production
   ```

3. **Start Server**
   ```bash
   npm start
   ```

4. **Use Process Manager** (Recommended)
   ```bash
   # PM2
   npm install -g pm2
   pm2 start server.js --name one-api
   ```

## Security Considerations

- ✅ Input validation
- ✅ MongoDB injection prevention (Mongoose)
- ✅ CORS configuration
- ✅ Error message sanitization (production)
- ⚠️ Add authentication for admin endpoints (future)
- ⚠️ Add rate limiting (future)
- ⚠️ Add request validation middleware (future)

## Future Enhancements

- [ ] Admin authentication
- [ ] Product CRUD operations (admin)
- [ ] Image upload handling
- [ ] Pagination for products/reviews
- [ ] Search functionality
- [ ] Rate limiting
- [ ] Request validation middleware
- [ ] API documentation (Swagger)
- [ ] Unit and integration tests

## License

ISC

## Support

For issues or questions, refer to the main project documentation.

