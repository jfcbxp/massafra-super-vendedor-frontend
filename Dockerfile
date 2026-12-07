FROM node:20 AS base
WORKDIR /app
COPY ./src /app/src
COPY ./web /app/web
COPY *.json /app/
COPY *.js /app/
COPY *.tsx /app/
RUN npm install --ignore-scripts
ENV NODE_ENV=production
RUN npx expo export --platform web
FROM nginx:alpine
RUN  touch /var/run/nginx.pid && \
     chown -R nginx:nginx /var/cache/nginx /var/run/nginx.pid
USER nginx
COPY --from=base /app/dist/ /usr/share/nginx/html/massafra-super-vendedor-frontend
COPY nginx.conf /etc/nginx/conf.d/default.conf