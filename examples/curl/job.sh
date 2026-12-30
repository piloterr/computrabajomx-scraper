#!/usr/bin/env bash
# Computrabajo Job API – cURL example
# Usage: PILOTERR_API_KEY=your-key ./job.sh
set -euo pipefail

curl -sS --fail-with-body -G "https://api.piloterr.com/v2/computrabajomx/job" \
  -H "x-api-key: ${PILOTERR_API_KEY}" \
  --data-urlencode query=https://mx.computrabajo.com/ofertas-de-trabajo/oferta-de-trabajo-de-contador-desarrolladora-inmobiliaria-en-merida-26880D41CF32442461373E686DCF3405
