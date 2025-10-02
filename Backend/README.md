# Practo Internship Backend (Module 3) - CommonJS

## Quick start
1. Copy `.env.example` -> `.env` and fill in values (MongoDB URI, JWT secret, Razorpay keys, Cloudinary keys).
2. Install dependencies:
   npm install express mongoose dotenv cors bcryptjs jsonwebtoken multer cloudinary multer-storage-cloudinary razorpay body-parser nodemon
3. Seed tests (optional):
   npm run seed
4. Run server:
   npm run dev

## One-line install command (copy/paste after unzip)
npm install express mongoose dotenv cors bcryptjs jsonwebtoken multer cloudinary multer-storage-cloudinary razorpay body-parser nodemon

## API endpoints (summary)
- POST /api/auth/register
- POST /api/auth/login
- POST /api/prescriptions/upload (protected) - file form-data (file)
- POST /api/orders (protected) - create order with tests array and optional prescriptionId
- POST /api/payment/orders (protected) - create razorpay order for given orderId
- POST /api/payment/verify (protected) - verify signature and mark order completed
- POST /api/reports/upload (protected) - lab uploads report (file + orderId)
- GET /api/reports/:id/download (protected) - download report file
- GET /api/orders/my (protected) - user's orders
- GET /api/admin/users (admin) - list users
- GET /api/admin/orders (admin) - list all orders

