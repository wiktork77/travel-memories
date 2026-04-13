FROM nginx:alpine

RUN rm -rf /usr/share/nginx/html/*

COPY dist/travel-memories-v16 /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
