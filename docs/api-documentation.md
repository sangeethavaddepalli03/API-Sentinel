# API

## GET /api/health

200: `{ "success": true, "data": { "status": "ok", "uptimeSeconds": 1, "timestamp": "..." } }`

## Errors

`{ "success": false, "error": { "code": "NOT_FOUND", "message": "Route not found" } }`
