# ========== STAGE 1: BUILD ==========
FROM node:20-alpine AS builder
WORKDIR /app

# Salin file dependency
COPY package*.json ./
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi

# Salin semua file proyek
COPY . .
COPY .env .env

# Build Next.js untuk production
RUN npm run build

# ========== STAGE 2: RUN ==========
FROM node:20-alpine
WORKDIR /app

# Variabel environment
ENV NODE_ENV=production
ENV PORT=3000

# Copy hasil build dari stage builder
COPY --from=builder /app ./

# Expose port
EXPOSE 3000

# Jalankan app
CMD ["npm", "run", "start"]
