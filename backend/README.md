# Backend Helvetia / DAPI (ejemplo básico)

Este backend es un _placeholder_ mínimo para:

- Recibir eventos desde dispositivos DAPI / H.TAG.
- Simular la lógica de:
  - recepción de SOS,
  - registro,
  - futura actualización del mini-map Helvetia.

## Endpoints

- `GET /`  
  Respuesta simple para comprobar que el servidor está vivo.

- `POST /event`  
  Endpoint para recibir eventos desde el dispositivo.  
  (por ejemplo: JSON con `{ id, tipo_evento, lat, lon, bateria }`)

## Próximos pasos

- Integrar una base de datos (PostgreSQL / SQLite).
- Exponer API para la app Helvetia Map.
- Añadir autenticación y verificación criptográfica.
