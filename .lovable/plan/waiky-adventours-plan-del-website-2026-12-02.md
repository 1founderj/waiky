# Waiky Adventours — plan del website

## Objetivo
Crear un sitio multipágina premium en español, inglés, alemán y francés para descubrir las experiencias de Waiky Adventours y solicitar una reserva por WhatsApp, sin reservas automáticas ni almacenamiento de datos personales.

## 1. Identidad y fotografías
- Usar el logo adjunto, con composición editorial, tipografía expresiva y legible, contraste blanco/carbón y un acento verde para las acciones principales.
- **Dejar espacios reservados para las fotografías originales**, como has indicado. No usar fotografías de banco, imágenes generadas ni material de otras empresas.
- Mantener dimensiones estables en portadas, tarjetas y futuras galerías para reemplazar los espacios sin rehacer las páginas. No mostrar galerías interactivas vacías.
- Diseñar portada amplia, nombre de marca protagonista, navegación clara, transiciones sutiles y una experiencia móvil cuidada. El impacto fotográfico definitivo llegará cuando entregues las originales.

## 2. Páginas y navegación
Crear páginas reales para:
- Inicio: presentación, experiencias destacadas, Arequipa, montaña, aventura, cultura y naturaleza, empresa y consulta por WhatsApp.
- Destinos y página de Arequipa.
- Experiencias y páginas propias de Trekking y montaña, Aventura, y Cultura y naturaleza, clasificando las actividades por su contenido disponible.
- Fichas individuales de tours con contenido aprovechable del briefing: Misti — Aguada Blanca y Sur Chiguata; Chachani — uno y dos días; Pichu Pichu; Coropuna; Mismi; Hualca Hualca; Ruta del Sillar; Laguna de Salinas; Rafting Río Chili; Bike Trail Pichu Pichu; Escalada en roca.
- Nosotros, con presentación, misión, visión y especialización verificables.
- Viajes escolares, con consulta de propuesta personalizada.
- Contacto, con dirección, teléfonos, redes y WhatsApp.

Las fichas incompletas mostrarán únicamente información disponible y no contradictoria; no tendrán apartados vacíos. Los programas del Mismi con duración contradictoria no se ofrecerán como variantes confirmadas.

**No publicar todavía:** Colca de un día, Sandboarding, Misti de tres días, destinos Cusco/Puno/Selva ni categoría Vivencial. Tampoco páginas de equipo sin información suficiente, testimonios inventados, sellos institucionales, datos bancarios o políticas legales sin aprobación de la empresa.

## 3. Contenido confiable
- Usar el briefing como fuente principal; corregir redacción sin cambiar el significado.
- Excluir cifras, horarios, duraciones y afirmaciones contradictorias: altitud del Misti, campo base de Aguada Blanca, horarios disputados de Chachani, duración de Coropuna, programas/precios del Mismi, precio/horario del Sillar y clases de rápidos del rafting, entre otros señalados en el briefing.
- No convertir contenido pendiente en hechos ni sustituir datos faltantes por suposiciones.
- Mostrar dificultad y requisitos solo con respaldo del briefing; no presentar las ascensiones de altura como actividades sin exigencia física o riesgo.
- Mantener preparados los contenidos legales sin publicar páginas ni enlaces vacíos.

### Precios confirmados para publicar
- Misti — Aguada Blanca: **S/ 400 por persona**, mínimo 4 pasajeros.
- Misti — Sur Chiguata: **S/ 380 por persona**, mínimo 4 pasajeros.
- Chachani — un día: **S/ 380 por persona**, mínimo 4 pasajeros.
- Chachani — dos días: **S/ 400 por persona**, mínimo 4 pasajeros.
- Coropuna — Ruta Sur: **S/ 980 por persona**, mínimo 4 pasajeros.
- Mismi y Ruta del Sillar quedarán sin precio; no inventar tarifas para los demás tours ni convertir soles a otras monedas.

### Eslogan y correo
- **Eslogan:** no usar eslogan oficial por ahora. Los titulares se redactarán a partir del contenido confirmado, sin presentarlos como eslogan de la marca.
- **Correo confirmado:** publicar `waikyadventours@hotmail.com` en Contacto y en el pie de página, con enlace para escribir un correo. Las solicitudes de reserva seguirán gestionándose por WhatsApp.

## 4. Cuatro idiomas completos
- Español predeterminado y versiones completas en inglés, alemán y francés.
- URLs bajo `/es/`, `/en/`, `/de/` y `/fr/`, con enlaces localizados.
- Selector accesible también en móvil, conservando la página equivalente al cambiar de idioma.
- Traducir navegación, descripciones, itinerarios disponibles, formularios, mensajes de WhatsApp y metadatos con lenguaje natural.
- Guardar contenido y traducciones en archivos estructurados para actualizarlos sin rehacer el diseño.

## 5. Descubrimiento y consultas por WhatsApp
- Búsqueda y filtros de experiencias por categoría y datos confirmados de duración/dificultad; cualquier filtro de precio se aplicará solo a las tarifas aprobadas, distinguiendo los tours sin precio publicado.
- Fichas con descripción, itinerario, incluye/no incluye, qué llevar e información importante únicamente donde haya contenido válido.
- Botones contextuales y botón flotante discreto en todo el sitio.
- Formulario breve de consulta que permita incluir fecha tentativa, adultos, niños, nombre y país en el mensaje, sin almacenar ni enviar esos datos a otro servicio.
- Abrir exclusivamente `https://wa.me/51974748986?text=…`, con texto codificado y traducido, identificando tour y variante cuando corresponda.
- La acción solicita disponibilidad e información: nunca confirma automáticamente una reserva.

## 6. SEO, accesibilidad y rendimiento
- Títulos y descripciones únicos por página e idioma, Open Graph, `hreflang`, canonical y sitemap con URLs reales del sitio cuando esté publicado.
- Datos estructurados basados solo en información confirmada, sin valoraciones ni precios inventados.
- Preparar Analytics y Search Console sin activarlos con identificadores ficticios ni registrar datos personales del formulario.
- Navegación por teclado, foco visible, contraste suficiente, etiquetas accesibles y respeto por movimiento reducido.
- Espacios de imágenes estables y preparación para carga optimizada de las originales.

## Detalles técnicos
- Conservar React, TypeScript, Vite y Tailwind sobre la estructura existente de TanStack Start; usar TanStack Router como solución equivalente a React Router, sin cambiar de framework.
- Hacer que `/` abra la experiencia en español, sin dejar la página inicial de plantilla.
- Separar rutas, componentes compartidos, datos turísticos, traducciones y generación de enlaces de WhatsApp. Mantener el comportamiento comercial en el navegador: sin Cloud, base de datos, autenticación, APIs de WhatsApp ni funciones de reserva en servidor.
- Despliegue por Lovable; no prometer compatibilidad verificada con Vercel para esta plantilla.

## Validación antes de entregar
- Recorrer inicio → categoría → tour → consulta de WhatsApp con datos de ejemplo y comprobar destinatario, idioma y texto codificado.
- Comprobar las cuatro versiones y que el cambio de idioma conserva la experiencia seleccionada.
- Probar búsqueda, filtros, menú móvil y navegación por teclado.
- Revisar escritorio, tablet y móvil: textos, espacios reservados y botón flotante sin superposiciones.
- Ejecutar pruebas de las reglas de WhatsApp, de los cinco precios aprobados con su mínimo de 4 pasajeros y de exclusión de datos no aprobados; revisar errores y enlaces rotos.

**Entrega:** sitio navegable en cuatro idiomas, sin eslogan oficial, con los precios aprobados, el correo confirmado, consultas por WhatsApp y espacios listos para tus fotografías; los demás contenidos pendientes se incorporarán únicamente tras confirmación.