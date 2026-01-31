# ---- Base image versions ----
ARG NODE_VERSION=20-alpine

# ---- Builder ----
FROM node:${NODE_VERSION} AS deps
WORKDIR /app

# Install dependencies separately to leverage Docker layer caching
COPY package.json package-lock.json* pnpm-lock.yaml* yarn.lock* .npmrc* ./
# Pick your installer; uncomment the one you use
# RUN npm ci
# RUN yarn --frozen-lockfile
RUN if [ -f package-lock.json ]; then npm ci; \
    elif [ -f pnpm-lock.yaml ]; then corepack enable && corepack prepare pnpm@latest --activate && pnpm install --frozen-lockfile; \
    elif [ -f yarn.lock ]; then yarn install --frozen-lockfile; \
    else npm install; fi

# Copy the rest of the source
COPY . .

# Set production env to optimize builds
ENV NODE_ENV=production
# Ensure Next.js produces standalone server
# Place this in next.config.js too: output: 'standalone'
# Build the app
RUN npm run build || (echo "If you use pnpm/yarn, change build command accordingly" && exit 1)

# ---- Runner ----
FROM node:${NODE_VERSION} AS runner
WORKDIR /app

ENV NODE_ENV=production
# Next.js defaults to port 80
ENV PORT=80
EXPOSE 80

# Create non-root user
RUN addgroup -S nextjs && adduser -S nextjs -G nextjs
USER nextjs

# Copy standalone output + public assets
# .next/standalone contains the compiled server and necessary node_modules
COPY --from=deps /app/.next/standalone ./
# static files generated during build
COPY --from=deps /app/.next/static ./.next/static
# public assets
COPY --from=deps /app/public ./public

# Optional: Healthcheck (basic TCP)
# HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
#   CMD node -e "require('http').get('http://127.0.0.1:' + (process.env.PORT||80), res => { if(res.statusCode<500) process.exit(0); else process.exit(1) }).on('error', ()=>process.exit(1))"

# Start Next.js
CMD ["node", "server.js"]
