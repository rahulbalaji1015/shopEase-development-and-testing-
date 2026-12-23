
# Stage 1: Build the TypeScript application
FROM node:24-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY tsconfig.json ./
COPY src ./src

RUN npm run build


# Stage 2: Production image
FROM node:24-alpine

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=5000
ENV DATA_DIR=data

COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY --from=builder /app/dist ./dist

# Copy initial JSON data into the image
COPY data ./data

# Run as a non-root user
RUN chown -R node:node /app
USER node

EXPOSE 5000

CMD ["node", "dist/server.js"]
