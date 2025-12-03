# Stage 1: Build
FROM node:20-alpine AS builder

WORKDIR /workspace

# Define build arguments for environment variables (no default values)
ARG ENV
ARG VITE_CS_MODE_BASE_NAME
ARG VITE_ESTIMATION_SERVICE_BASE_URL
ARG VITE_APPSEC_URL
ARG VITE_CW_BACKEND_URL
ARG VITE_ELLM_SERVICE_BASE_URL
ARG VITE_GNC_PCE_ASSISTANT_NAME
ARG VITE_WEBSOCKET_URL

# Set build arguments as environment variables for the build process
ENV VITE_CS_MODE_BASE_NAME=${VITE_CS_MODE_BASE_NAME}
ENV VITE_ESTIMATION_SERVICE_BASE_URL=${VITE_ESTIMATION_SERVICE_BASE_URL}
ENV VITE_CW_BACKEND_URL=${VITE_CW_BACKEND_URL}
ENV VITE_ELLM_SERVICE_BASE_URL=${VITE_ELLM_SERVICE_BASE_URL}
ENV VITE_GNC_PCE_ASSISTANT_NAME=${VITE_GNC_PCE_ASSISTANT_NAME}
ENV VITE_WEBSOCKET_URL=${VITE_WEBSOCKET_URL}
ENV VITE_APPSEC_URL=${VITE_APPSEC_URL}



# Enable pnpm via corepack
RUN corepack enable

# Copy root-level manifests first for better layer caching
COPY pnpm-workspace.yaml ./
COPY package.json ./
COPY pnpm-lock.yaml ./

# Copy the rest of the repository (Nx workspace)
COPY . .

# Install dependencies at the workspace root
RUN pnpm install --frozen-lockfile

# Build the constructionSchedular app (environment variables are now available)
WORKDIR /workspace/apps/constructionSchedular
RUN pnpm run build:$ENV

# Stage 2: Serve static files with Nginx on port 8080
FROM nginx:alpine AS runner

# Copy custom Nginx config to listen on 8080 and SPA fallback
COPY apps/constructionSchedular/nginx.conf /etc/nginx/conf.d/default.conf

# Copy built assets from the builder stage
COPY --from=builder /workspace/apps/constructionSchedular/dist /usr/share/nginx/html

EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]