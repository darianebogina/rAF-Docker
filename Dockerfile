FROM nginx
WORKDIR /usr/share/nginx/html
COPY index.html .
COPY index.js .
COPY style.css .