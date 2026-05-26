# Dale! - Product Brief & Roadmap

Este documento registrará las decisiones estratégicas, el alcance del MVP, la arquitectura No-Code y el plan de ejecución para **Dale!**, la super-app adaptada al contexto venezolano.

---

## 1. Visión General
- **Nombre del Proyecto:** Dale!
- **Propósito:** Ser la plataforma de servicios y delivery líder en Venezuela, adaptada a las realidades económicas, de pago y logísticas del país.
- **Mentor/CTO/PM:** Antigravity (AI Startup Mentor & CTO)
- **Fundador:** [Usuario]

---

## 2. Alcance del MVP (Definido en Grill-Me)
- **Vertical Inicial:** Food Delivery (Restaurantes premium, dark kitchens y cadenas seleccionadas).
- **Propuesta de Valor:** Experiencia premium, velocidad y transparencia total.
- **Características Clave del MVP:**
  - **Seguimiento Inteligente de Baja Frecuencia:** Ubicación del repartidor actualizada cada 2-3 minutos en lugar de tiempo real continuo (reduce consumo de batería, datos móviles y costos de Firebase).
  - **Transparencia Total para Repartidores:** Pantalla de oferta detallada (distancia, tarifa, comisión clara, ubicación de recogida y entrega antes de aceptar).
  - **Agente de Soporte con IA Integrado:** Un agente basado en Inteligencia Artificial (vía API/Make.com) que tiene acceso al estado del pedido y responde de forma natural, resolviendo dudas sin necesidad de intervención humana inmediata.
  - **Diseño Premium y Dinámico:** UI moderna, vibrante, intuitiva y optimizada para conversión en FlutterFlow.
  - **Arquitectura de Pagos Multimoneda Adaptada (VES/USD):**
    - Precios de restaurantes cargados en USD, con conversión automática al precio del día según la tasa oficial del Banco Central de Venezuela (BCV), actualizada automáticamente a diario vía automatización (Make.com).
    - **Reconciliación Automática de Pago Móvil:** Para evitar fraudes con capturas de pantalla falsas, el usuario ingresa los datos de su transferencia (teléfono emisor y número de referencia). Un webhook (Make.com) lee las notificaciones bancarias de correo/SMS de Dale!, concilia el pago automáticamente en segundos y libera el pedido a la cocina de forma segura.
    - **Flujo Inteligente de Efectivo y "Saldo Ñapa":** En pagos con efectivo, el cliente especifica la denominación de su billete (ej. $20) en el checkout. La app calcula el cambio exacto requerido y alerta al repartidor/restaurante antes de aceptar la ruta. Si no hay cambio físico exacto, el vuelto se acredita al instante en el monedero digital del cliente dentro de la app como **"Saldo Ñapa"** para incentivar la recompra.
    - **Pagos a Repartidores 100% Automatizados:** Integración de la base de datos con la API de Pago Móvil Jurídico del banco de Dale! (vía módulo HTTP en Make.com). Cuando el cliente confirma la recepción exitosa del pedido, se dispara un webhook que ejecuta el Pago Móvil de la comisión del motorizado de forma instantánea y automatizada 24/7, sin intervención humana.
  - **Onboarding de Menús y Fotos Inteligente (Súper Speed):**
    - **Extracción de Catálogos vía IA:** En lugar de tipear menús, el restaurante proporciona su menú digital en PDF o su cuenta de Instagram/WhatsApp. Un flujo de IA (Gemini/Make.com) lee y estructura automáticamente los platos, precios, descripciones y opcionales (modificadores de acompañamientos) en un formato JSON listo para insertarse en la base de datos en menos de 1 minuto.
    - **Embellecimiento Fotográfico Realista:** Integración con APIs de edición visual (ej. Photoroom/Make.com) para eliminar automáticamente fondos distractores, mejorar la iluminación y optimizar las fotos de redes sociales del restaurante. Se cuida estrictamente la veracidad de los platos para evitar falsas expectativas, logrando una estética premium, uniforme y honesta.

---

## 3. Zona de Lanzamiento (Piloto)
- **Estado:** Lara, Venezuela.
- **Municipios:** Iribarren (Barquisimeto) y Palavecino (Cabudare).
- **Enfoque de Mercado:** Desplazar a la competencia mediante hiper-localización, soporte humano-IA ultra-premium, y una alianza de crecimiento real con los restaurantes locales (asesoría digital, mejora de fotos y marketing integrado).

---

## 4. Identidad Visual & Look & Feel
- **Concepto Creativo:** *Los Crepúsculos de Lara* (Premium, dinámico y con mucha identidad local).
- **Paleta de Colores:**
  - **Primario (60%):** **"Naranja Crepúsculo" (Terracota Cálido)**. Evoca los atardeceres de Barquisimeto, es acogedor, estimula el apetito y se aleja del rojo genérico de PedidosYa.
  - **Secundario (30%):** **"Negro Elegante / Blanco Hueso"**. Fondos minimalistas para que la fotografía de la comida sea la protagonista absoluta.
  - **Acento (10%):** **"Verde Aguacate / Lima Eléctrico"**. Usado para botones de acción crítica (como "¡Dale!") y elementos dinámicos.
- **Tipografía:** Moderna, geométrica y redonda (estilo *Inter* o *Outfit*) que sea fácil de leer en cualquier teléfono.

---

## 5. Estrategia de Ejecución: De 0 a 1 sin Presupuesto
- **Fase 0: El Prototipo Interactivo (Costo Cero):** Antes de contratar o pagar planes de servidores/desarrollo, se construirá un simulador interactivo de la app en **Figma** (100% gratuito). Esta maqueta simulará el flujo de pedidos, la billetera "Ñapa" y las pantallas dinámicas en un teléfono real.
- **Objetivo de la Fase 0:**
  1. **B2B Pitch:** Mostrar el prototipo a los primeros 15 restaurantes en Barquisimeto/Cabudare para firmar acuerdos de exclusividad o prelación.
  2. **Fundraising:** Utilizar la maqueta premium y los acuerdos firmados para levantar capital semilla local ($2,000 - $5,000) o autofinanciarse con membresías iniciales.

---

## 6. Fase Actual: Grill-Me (Alineación Estratégica)
*Estamos definiendo las bases del negocio y reduciendo la idea a un MVP ejecutable.*

- **Estado:** En progreso.
- **Próximos pasos:** Responder a las preguntas estratégicas una por una para consolidar el enfoque de negocio.
