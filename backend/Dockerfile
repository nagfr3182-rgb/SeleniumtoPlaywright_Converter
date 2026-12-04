# Multi-stage build for production
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

# Production image
FROM node:20-alpine AS runner

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY --from=builder /app/dist ./dist
# Create directory for SQLite db
RUN mkdir -p /app/data

ENV PORT=5000
ENV NODE_ENV=production
ENV DB_PATH=/app/data/converter.db

EXPOSE 5000

CMD ["node", "dist/index.js"]
