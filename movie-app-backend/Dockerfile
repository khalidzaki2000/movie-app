FROM node:24-alpine
WORKDIR /usr/src/app

COPY tsconfig.json package.json package-lock.json ./
COPY src ./src

RUN npm ci
RUN npm run build

CMD ["npm", "start"]