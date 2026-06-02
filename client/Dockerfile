FROM node:20-alpine AS builder
WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Build the client
RUN npm run build

# ── Production stage with nginx ───────────────────────────────────
FROM nginx:alpine

# Copy nginx config
COPY nginx.conf /etc/nginx/nginx.conf

# Copy built React app
COPY --from=builder /app/dist /app/dist

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]