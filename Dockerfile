FROM node:24-alpine AS build-step
WORKDIR /app
ENV PATH /app/node_modules/.bin:$PATH
COPY package.json package-lock.json index.html vite.config.js ./
COPY ./src ./src
RUN npm i
RUN npm run build

FROM python:3
WORKDIR /app
COPY --from=build-step /app/dist ./dist

RUN mkdir ./server
COPY server/requirements.txt server/.env ./server/
COPY server/server-deploy.py ./server/server.py
RUN pip install -r ./server/requirements.txt

EXPOSE 3000
WORKDIR /app/server
CMD ["gunicorn", "-b", ":3000", "server:app"]