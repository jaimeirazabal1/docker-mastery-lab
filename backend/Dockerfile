# backend/Dockerfile
FROM node:18-alpine AS development

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm ci

COPY . .

RUN npm run build

FROM node:18-alpine AS production

ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm ci --omit=dev

COPY --from=development /usr/src/app/dist ./dist

# Use un usuario sin privilegios
RUN addgroup -S app && adduser -S app -G app \
    && mkdir -p /usr/src/app \
    && chown -R app:app /usr/src/app

USER app

EXPOSE 3000

CMD ["node", "dist/main"]