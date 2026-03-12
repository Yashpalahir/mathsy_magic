# Mathsy Classes - Setup & Deployment Guide

Follow these steps to get your production-ready coaching platform up and running.

## 1. Prerequisites
- **Node.js** (v18 or higher)
- **Supabase Account** (for PostgreSQL database)
- **Cloudinary Account** (for image storage)

---

## 2. Supabase Connection Troubleshooting (P1001 Error)
If you see `Error: P1001: Can't reach database server`, it is likely because your network does not support **IPv6** (which Supabase uses for direct connections).

### The Fix: Use the Supabase Connection Pooler
1. Go to **Supabase Dashboard > Settings > Database**.
2. Scroll to the **Connection string** section.
3. Select the **Prisma** tab.
4. Toggle **Use connection pooler** to **ON**.
5. Change the mode to **Transaction**.
6. Copy the string. It should look like this:
   `postgresql://postgres.[ID]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1`
7. Update your `.env` file with this new string.

---

## 3. Environment Variables
Create a `.env` file in the root directory and fill in the following:

```env
# Database (Supabase)
DATABASE_URL="postgresql://postgres:[PASSWORD]@[HOST]:6543/postgres?pgbouncer=true"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
AUTH_SECRET="your-32-character-secret" # Generate with: openssl rand -base64 32

# Cloudinary
CLOUDINARY_CLOUD_NAME="your_cloud_name"
CLOUDINARY_API_KEY="your_api_key"
CLOUDINARY_API_SECRET="your_api_secret"
```

---

## 4. Initializing the Project
Run these commands in your terminal:

```bash
# 1. Install dependencies
npm install

# 2. Push schema to Supabase
npx prisma db push

# 3. Generate Prisma Client
npx prisma generate

# 4. Seed the database with sample data
npx prisma db seed
```

---

## 5. Development Mode
Run the app locally:
```bash
npm run dev
```

## 🔐 Credentials (After Seeding)
- **Admin**: `admin@mathsy.com` / `admin123`
- **Tutor**: `tutor@mathsy.com` / `tutor123`
- **Student**: `student@mathsy.com` / `student123`

---

## ☁️ Cloudinary Configuration
1. Login to Cloudinary.
2. Go to **Settings > Upload**.
3. Create an **Upload Preset** named `mathsy_questions` (unsigned or signed, whichever you prefer).
4. Update the name in `app/api/upload/route.ts` if you chose a different preset.
