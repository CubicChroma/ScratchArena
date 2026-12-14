FROM node:24-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev && mkdir /data && chown node:node /data
COPY engine.js server.js index.html ./
ENV PORT=8080 DATA_DIR=/data
EXPOSE 8080
USER node
CMD ["node","server.js"]
