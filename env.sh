cat <<EOF > /usr/share/nginx/html/env-config.js
window._env_ = {
  PROD_HOST: "${PROD_HOST}",
  CONS_HOST: "${CONS_HOST}"
};
EOF