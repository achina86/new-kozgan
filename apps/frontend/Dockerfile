FROM node:20-alpine AS base
WORKDIR /app
COPY package*.json ./
RUN npm ci

COPY . .

RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=base /app/package*.json ./
COPY --from=base /app/node_modules ./node_modules
COPY --from=base /app/.next ./.next
COPY --from=base /app/public ./public
COPY --from=base /app/next.config.js ./
COPY --from=base /app/app ./app
COPY --from=base /app/components ./components
COPY --from=base /app/lib ./lib
COPY --from=base /app/tailwind.config.js ./
COPY --from=base /app/postcss.config.js ./
COPY --from=base /app/tsconfig.json ./

EXPOSE 3000
CMD ["npm", "run", "start"]
