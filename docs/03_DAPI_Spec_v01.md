# DAPI v0.1 – Especificación de Producto

## Rol de DAPI

DAPI es el primer módulo físico del sistema H.TAG, pensado para:

- Integrarse en cascos, arneses o mochilas.
- Detectar caídas e impactos.
- Enviar alertas SOS a backend y app Helvetia.
- Servir como paso inicial hacia el H.TAG completo.

## Arquitectura base

- MCU: ESP32 (u otro similar) como prototipo.
- Sensores:
  - IMU (acelerómetro + giroscopio) para caídas/movimiento.
  - Botón de pánico físico.
- Conectividad:
  - LTE-M / NB-IoT para comunicación urbana.
  - GNSS (GPS/GLONASS) para posición.
- Energía:
  - Batería recargable.
  - Futuro: integrar pull-gen + solar.

Flujo básico:

1. Sensor detecta impacto o el usuario pulsa botón.
2. MCU procesa el evento.
3. Se obtiene o se actualiza posición GNSS.
4. Se envía mensaje SOS al backend Helvetia.
5. La app y el mini-map muestran la alerta.

## Objetivos de v0.1 (MVP)

- Latencia SOS: ≤ 10 s desde evento hasta recepción en backend.
- Tiempo a primer fix GNSS: ≤ 30 s.
- Consumo en reposo muy bajo para buena autonomía.
- Robustez mecánica básica (IP67 prototipo).

## Relación con H.TAG

DAPI v0.1 = versión “urbana / casco” del futuro H.TAG.
Es la primera prueba real del stack:

Sensores → MCU → Conectividad → Backend Helvetia → App / mini-map.
