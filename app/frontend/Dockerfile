FROM node:20-alpine AS build
WORKDIR /app

# 使用淘宝 npm 镜像源
RUN npm config set registry https://registry.npmmirror.com/

COPY package.json package-lock.json* ./
RUN npm ci --registry=https://registry.npmmirror.com/
COPY . .
RUN npm run build

FROM alpine:latest
COPY --from=build /app/dist /app/dist
