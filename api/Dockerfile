FROM node:20-alpine AS builder
WORKDIR /app

# Copy package files first
COPY package*.json ./

# Install Python and build tools required for better-sqlite3
RUN apk add --no-cache python3 make g++

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Build TypeScript
RUN npm run build

# ── Production stage ──────────────────────────────────────────────
FROM node:20-alpine
WORKDIR /app

# Install only runtime dependencies (production)
COPY package*.json ./
RUN apk add --no-cache python3 make g++ && \
    npm install --only=production && \
    apk del python3 make g++

# Copy built app from builder
COPY --from=builder /app/dist ./dist

EXPOSE 3001
CMD ["node", "dist/index.js"]