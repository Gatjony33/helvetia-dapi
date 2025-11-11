# Helvetia Map y Mini-Map de Supervivencia

## Concepto

El mini-map Helvetia es un mapa de:

- Dispositivos H.TAG / DAPI.
- Puntos seguros (refugios, ciudades, campamentos).
- Recursos (agua, kits, medicinas).
- Zonas de riesgo (derrumbes, incendios, conflictos).

Se construye agregando datos breves enviados por cada nodo:

- latitud / longitud
- hora
- estado (normal / SOS)
- nivel de batería
- tipo de señal (Mesh / LTE-M / satélite)

## Capas de conectividad

1. **Mesh local (LoRa / LoRaWAN / Bluetooth Mesh)**  
   - Los dispositivos se ven entre sí.
   - Reenvían mensajes en cadena.
   - Ideal para zonas sin infraestructura (campo de refugiados, montaña, pueblos aislados).

2. **LPWAN / LTE-M / NB-IoT**  
   - Donde hay cobertura móvil.
   - Mensajes compactos, bajo consumo, conexión al backend Helvetia.

3. **Satélite (opcional / nivel premium)**  
   - Cuando no hay nada terrestre.
   - Mensajes cortos de estado y posición.

4. **Helvetia Gateway + Cloud**  
   - Recibe todos los mensajes.
   - Filtra, agrega y publica el mini-map.
   - Puede ofrecer:
     - Mapas offline.
     - Capas públicas/privadas.
     - Panel especial para ONGs / rescatistas.

## Visualización en el dispositivo (versión con pantalla)

En la pantalla del H.TAG se pueden mostrar:

- Ríos / agua cercana.
- Ciudades / refugios.
- Otros H.TAG cercanos.
- Flechas de dirección y distancia.

La idea es que, aunque no tengas móvil ni red, puedas ver en el propio dispositivo:

- Hacia dónde ir.
- Quién más está cerca.
- Dónde hay ayuda o peligro.

