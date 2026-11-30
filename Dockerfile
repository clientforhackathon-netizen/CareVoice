FROM nginx:alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html /usr/share/nginx/html/index.html
COPY styles.css /usr/share/nginx/html/styles.css
COPY carevoice-core.js /usr/share/nginx/html/carevoice-core.js
COPY app.js /usr/share/nginx/html/app.js
COPY appointments-template.csv /usr/share/nginx/html/appointments-template.csv
COPY manifest.webmanifest /usr/share/nginx/html/manifest.webmanifest
COPY carevoice-icon.svg /usr/share/nginx/html/carevoice-icon.svg
COPY carevoice-192.png /usr/share/nginx/html/carevoice-192.png
COPY carevoice-512.png /usr/share/nginx/html/carevoice-512.png
COPY sw.js /usr/share/nginx/html/sw.js

EXPOSE 80
