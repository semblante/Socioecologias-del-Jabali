#!/bin/sh
# La clave del panel es del cliente: la variable solo sirve para crear la cuenta la primera vez.
# Si la olvida: POCKETBASE_ADMIN_RESET=1, reiniciar, y volver a quitar la variable.
set -eu
if [ -n "${POCKETBASE_ADMIN_EMAIL:-}" ] && [ -n "${POCKETBASE_ADMIN_PASSWORD:-}" ]; then
  if [ "${POCKETBASE_ADMIN_RESET:-}" = "1" ]; then
    /app/pocketbase admin update "$POCKETBASE_ADMIN_EMAIL" "$POCKETBASE_ADMIN_PASSWORD" --dir=/pb_data || true
  else
    # Falla sin cambiar nada si la cuenta ya existe.
    /app/pocketbase admin create "$POCKETBASE_ADMIN_EMAIL" "$POCKETBASE_ADMIN_PASSWORD" --dir=/pb_data || true
  fi
fi
exec /app/pocketbase serve --http=0.0.0.0:8080 --dir=/pb_data --migrationsDir=/app/pb_migrations
