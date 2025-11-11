# Flujo de Detección de Caídas y SOS – H.TAG / DAPI

Objetivo: reducir falsas alarmas, pero proteger al usuario aunque esté inconsciente.

## Idea clave

- Cuando hay una caída/impacto, el dispositivo **no lanza el SOS directo**.
- Entra en “modo duda” y **le pregunta al usuario**.
- Solo una negación explícita (NO) cancela la alerta.
- Si el usuario no responde o confirma (SÍ), se envía SOS.

## Flujo lógico (texto)

1. DETECCIÓN  
   La IMU registra un evento fuerte (impacto, caída, frenada brusca).  
   → Pasar a **MODO DUDA**.

2. MODO DUDA  
   - Vibración fuerte.  
   - Pantalla encendida con mensaje:  
     "¿Es una emergencia?  
      [SÍ]   [NO]"  
   - Cuenta atrás (por ejemplo 20–30 segundos).  
   → Estado: **ESPERA DE RESPUESTA**.

3A. RESPUESTA: NO  
   - El usuario pulsa NO (botón rojo o zona táctil NO).  
   - Acción:
     - Cancelar alerta.
     - Registrar el evento como "falsa alarma / caída sin herida".  
   - Volver a estado normal.

3B. RESPUESTA: SÍ  
   - El usuario pulsa SÍ (botón verde o zona táctil SÍ).  
   - Acción:
     - Enviar SOS completo:
       - Ubicación
       - Tipo de evento
       - Nivel de batería
       - ID del dispositivo  
   - Estado: SOS ENVIADO.

3C. SIN RESPUESTA (timeout)  
   - La cuenta atrás llega a 0.  
   - No hubo pulsación de SÍ ni NO.  
   - Acción:
     - Asumir que el usuario puede estar inconsciente.
     - Enviar SOS completo (igual que en SÍ).
     - Opcional: aumentar frecuencia de beacons.  
   - Estado: SOS ENVIADO.

## Resumen de diseño

- Si el usuario dice **NO** → se cancela.
- Si dice **SÍ** o no puede responder → el sistema actúa.

La funcionalidad del H.TAG **no depende de la respuesta del usuario para activarse**,  
depende de la **negación explícita del usuario para desactivarse**.
