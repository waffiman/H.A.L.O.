# Stage 1: build the public marketing site (../marketing) into static files.
# server.js serves the result at /marketing; see marketing/README.md.
FROM node:22-alpine AS marketing
WORKDIR /build
COPY marketing/package.json marketing/package-lock.json ./
RUN npm ci
COPY marketing/ ./
RUN npm run build

FROM node:22-alpine
# No docker CLI / socket here: bin/docker forwards to the halo-ops sidecar.
RUN apk add --no-cache curl
COPY dashboard/bin/docker /usr/local/bin/docker
RUN chmod 0755 /usr/local/bin/docker
WORKDIR /app
# Build context = repo root (see docker-compose.ionos.yml)
COPY dashboard/package.json dashboard/package-lock.json ./
RUN npm ci --omit=dev
COPY dashboard/ ./
COPY bookingSchedule.js ./bookingSchedule.js
COPY outcomePolicy.js ./outcomePolicy.js
COPY timezoneResolver.js ./timezoneResolver.js
COPY locationTimezone.js ./locationTimezone.js
COPY dataRoot.js ./dataRoot.js
COPY sessionHealth.js ./sessionHealth.js
COPY xSessionHealth.js ./xSessionHealth.js
COPY igSessionHealth.js ./igSessionHealth.js
COPY tgSessionHealth.js ./tgSessionHealth.js
COPY tgSessionRepairWorker.js ./tgSessionRepairWorker.js
COPY waSessionHealth.js ./waSessionHealth.js
COPY waSessionRepairWorker.js ./waSessionRepairWorker.js
COPY leadChannel.js ./leadChannel.js
COPY leadLinks.js ./leadLinks.js
COPY contactPriority.js ./contactPriority.js
COPY manualSendQueue.js ./manualSendQueue.js
COPY crm/constants.js ./crm/constants.js
# server.js resolves the site at path.join(__dirname, '..', 'marketing', 'dist').
COPY --from=marketing /build/dist /marketing/dist
ENV PORT=3080
EXPOSE 3080
CMD ["node", "server.js"]
