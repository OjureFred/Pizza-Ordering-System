#STAGE 1: Build the application
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY tsconfig.json ./
COPY src ./src

RUN npx tsc

#STAGE 2: Production
FROM node:20-alpine

WORKDIR /app

COPY --from=builder /app/dist ./dist

COPY --from=builder /app/package.json ./

EXPOSE 3000

ENV NODE_ENV=Production

USER node

CMD ["node", "dist/index.js"]