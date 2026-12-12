# Waiky Adventours

PRD — WAIKY ADVENTOURS



Website multipágina internacional, premium y orientado a conversiones



Proyecto: Rediseño y desarrollo del website de Waiky Adventours

Ubicación: Arequipa, Perú

Objetivo principal: Atraer viajeros nacionales e internacionales, presentar las experiencias turísticas y generar solicitudes de reserva mediante WhatsApp.



---



1. INSTRUCCIÓN PRINCIPAL PARA LOVABLE



Hay un archivo adjunto llamado:



"briefing-contenido-waiky-adventours.md"



Es obligatorio consultar y analizar este archivo antes de comenzar el desarrollo.



El briefing contiene el material recopilado de los sitios anteriores de Waiky Adventours: información corporativa, tours, destinos, descripciones, itinerarios, precios, servicios, contacto y observaciones pendientes.



Debes utilizarlo como fuente principal para extraer y organizar el contenido del nuevo website.



Reglas obligatorias sobre el contenido



1. No inventar información, precios, horarios, itinerarios, servicios, certificaciones ni testimonios.

2. No publicar información marcada como PENDIENTE.

3. Identificar y evitar publicar datos contradictorios hasta que sean confirmados por la empresa.

4. Corregir errores evidentes de ortografía y redacción sin alterar el significado.

5. No utilizar fotografías, vídeos, textos ni elementos de plantilla que pertenezcan a otros negocios.

6. Priorizar fotografías auténticas de los destinos y actividades de Waiky Adventours.

7. No publicar afirmaciones de seguridad, certificaciones o respaldo institucional sin documentación verificable.



Si necesitas información adicional para completar alguna sección, utiliza contenido provisional claramente identificado internamente y solicita confirmación. No presentes información provisional como un hecho.



---



2. VISIÓN DEL PRODUCTO



Crear un website turístico de nivel internacional, con una experiencia visual excepcional, moderno, elegante, cinematográfico y altamente intuitivo.



El resultado debe transmitir:



- Aventura y exploración.

- Profesionalismo y confianza.

- Conocimiento de los Andes peruanos.

- Experiencias auténticas.

- Seguridad y acompañamiento.

- Calidad de servicio internacional.



El sitio debe competir visualmente con websites de operadores turísticos internacionales de primer nivel.



No queremos una plantilla turística genérica. Queremos una identidad digital propia, memorable y diferenciada.



Prioridades



1. Conversión de visitantes en solicitudes de reserva.

2. Experiencia de usuario sencilla e intuitiva.

3. Presentación visual de alto impacto.

4. Navegación rápida por destinos y experiencias.

5. Experiencia multilingüe completa.

6. Rendimiento, SEO y accesibilidad.



---



3. ARQUITECTURA Y TECNOLOGÍA



Desarrollar un website multipágina real, no una landing page extensa con secciones que simulan páginas.



Tecnología



- React.

- TypeScript.

- Vite.

- Tailwind CSS, si resulta conveniente para mantener consistencia visual.

- React Router o solución equivalente para navegación multipágina.

- Arquitectura de componentes reutilizables.

- Internacionalización mediante i18n.

- Despliegue preparado para Vercel.



Restricciones técnicas



- No implementar base de datos.

- No implementar backend.

- No implementar autenticación.

- No implementar sistemas de reservas internos.

- No utilizar WhatsApp API.

- No utilizar WhatsApp Business API o Cloud API.

- No integrar SDK de WhatsApp.

- No almacenar datos personales de los visitantes.



El website debe funcionar como una experiencia frontend estática, rápida y optimizada.



---



4. SISTEMA MULTILINGÜE — i18n OBLIGATORIO



La internacionalización debe formar parte de la arquitectura desde el inicio del desarrollo. No debe añadirse posteriormente como una traducción superficial.



Idiomas



Idioma| Código| Configuración

Español| es| Predeterminado

Inglés| en| Disponible

Alemán| de| Disponible

Francés| fr| Disponible



El español será el idioma predeterminado del website.



Requisitos de implementación



1. Implementar una solución i18n estructurada, como "react-i18next" o una alternativa equivalente.

2. Separar los textos de la interfaz del código de los componentes.

3. Mantener archivos de traducción independientes por idioma.

4. Evitar textos escritos directamente dentro de los componentes.

5. Traducir todo el contenido visible: menús, botones, formularios, mensajes, títulos, descripciones, fichas de tours, preguntas frecuentes, footer y páginas legales cuando estén disponibles.

6. Traducir los contenidos turísticos con lenguaje natural y terminología adecuada para cada mercado. No utilizar traducciones automáticas literales de baja calidad.

7. Mantener consistencia terminológica entre todas las páginas.

8. Permitir incorporar nuevos idiomas en el futuro sin modificar toda la aplicación.



Estructura sugerida



"src/locales/"



- "es/translation.json"

- "en/translation.json"

- "de/translation.json"

- "fr/translation.json"



URLs y navegación



Utilizar rutas localizadas:



- "/es/" — Español.

- "/en/" — Inglés.

- "/de/" — Alemán.

- "/fr/" — Francés.



El español debe ser la experiencia predeterminada para quien ingrese al dominio sin especificar idioma.



El selector de idioma debe estar disponible en el header y ser fácil de encontrar en dispositivos móviles.



Al cambiar de idioma, el usuario debe permanecer en la página equivalente, no regresar automáticamente al inicio.



Recordar la preferencia de idioma durante la navegación, sin obligar al usuario a seleccionarlo nuevamente en cada página.



Se puede detectar el idioma del navegador como sugerencia, pero no se debe reemplazar silenciosamente la preferencia explícita del usuario.



SEO internacional



Implementar:



- "hreflang" para es, en, de y fr.

- Canonical URLs.

- Sitemap con las versiones lingüísticas.

- Metadatos SEO traducidos.

- Titles y descriptions propios para cada idioma.

- URLs consistentes y localizadas cuando corresponda.

- Open Graph por idioma.



No utilizar una sola URL para mostrar contenidos diferentes según el idioma.



Criterio de aceptación



Las cuatro versiones deben estar completas y funcionales. No deben existir páginas parcialmente traducidas, botones sin traducir ni contenidos que aparezcan accidentalmente en español al navegar en otro idioma, salvo nombres propios y términos que deban mantenerse.



---



5. IDENTIDAD VISUAL Y DIRECCIÓN DE ARTE



Diseñar una identidad visual premium, contemporánea y editorial.



Dirección estética



Combinar:



- Fotografía de viajes cinematográfica.

- Diseño editorial moderno.

- Composición minimalista.

- Tipografía elegante y legible.

- Grandes fotografías panorámicas.

- Espacios en blanco bien utilizados.

- Jerarquía visual marcada.

- Contrastes bien definidos.

- Animaciones sutiles y sofisticadas.



Evitar:



- Apariencia de plantilla genérica.

- Exceso de colores.

- Tarjetas repetitivas sin personalidad.

- Animaciones exageradas.

- Elementos decorativos que dificulten la navegación.

- Diseños saturados de texto.

- Efectos que afecten el rendimiento.



Experiencia visual



Utilizar recursos actuales:



- Hero cinematográfico con fotografía o vídeo optimizado.

- Transiciones suaves entre páginas.

- Animaciones de entrada al hacer scroll.

- Efectos parallax moderados.

- Hover states elegantes.

- Galerías fotográficas inmersivas.

- Microinteracciones en botones y elementos interactivos.

- Transiciones de imágenes cuidadosamente seleccionadas.



El diseño debe producir una primera impresión memorable sin sacrificar velocidad ni usabilidad.



Respetar "prefers-reduced-motion".



---



6. ARQUITECTURA DEL WEBSITE



6.1 Inicio



Debe funcionar como una página de descubrimiento y conversión.



Secciones:



1. Hero principal cinematográfico.

2. Propuesta de valor de Waiky Adventours.

3. Experiencias destacadas.

4. Destinos principales.

5. Tours recomendados.

6. Experiencias de montaña.

7. Actividades de aventura.

8. Cultura y naturaleza.

9. Presentación de la empresa.

10. Elementos de confianza verificables.

11. Galería visual.

12. CTA para consultar y reservar por WhatsApp.

13. Footer completo.



El visitante debe entender rápidamente qué ofrece la agencia y cómo reservar.



6.2 Destinos



Página general para explorar los destinos disponibles.



Crear páginas individuales para los destinos que tengan contenido confirmado:



- Arequipa.

- Cusco.

- Puno, únicamente cuando exista contenido confirmado.

- Selva, únicamente cuando la empresa confirme que ofrece esos productos.



No crear páginas vacías o destinos ficticios.



6.3 Experiencias



Organizar los tours por categorías:



- Trekking y montaña.

- Aventura.

- Cultura y naturaleza.

- Experiencias vivenciales, solo si se confirman productos.



Cada categoría tendrá una página propia, con introducción visual y acceso a sus tours.



La clasificación sugerida en el briefing debe ser revisada antes de publicarse.



6.4 Páginas individuales de tours



Cada tour debe tener su propia URL y una presentación completa.



Estructura:



1. Hero con fotografía del destino.

2. Nombre de la experiencia.

3. Descripción.

4. Ubicación.

5. Duración.

6. Altitud, cuando corresponda.

7. Nivel de dificultad.

8. Itinerario.

9. Qué incluye.

10. Qué no incluye.

11. Qué llevar.

12. Información importante.

13. Precio, solo cuando esté confirmado.

14. Galería.

15. Preguntas frecuentes, con respuestas verificadas.

16. CTA de consulta y reserva por WhatsApp.

17. Experiencias relacionadas.



No mostrar campos vacíos ni información pendiente.



6.5 Nosotros



Incluir:



- Historia y presentación de la empresa.

- Misión.

- Experiencia y especialización.

- Equipo profesional, cuando se disponga de información.

- Filosofía de servicio.

- Fotografías auténticas.



No exagerar la trayectoria ni publicar afirmaciones no verificadas.



6.6 Viajes escolares



Página específica para presentar la organización de viajes de promoción y experiencias educativas.



Incluir la información disponible en el briefing y un CTA para solicitar una propuesta personalizada.



6.7 Contacto



Incluir:



- Dirección.

- Teléfonos.

- Correo confirmado.

- Redes sociales.

- Mapa de ubicación, si se dispone de una ubicación confirmada.

- Botón de WhatsApp.

- Horarios, únicamente si son confirmados.



6.8 Páginas legales



Preparar la arquitectura para:



- Política de privacidad.

- Términos y condiciones.

- Política de reservas, pagos y cancelaciones.

- Libro de reclamaciones.



El contenido legal debe ser proporcionado o validado por la empresa. No inventar políticas ni presentar textos genéricos como documentos legales aprobados.



---



7. SISTEMA DE RESERVAS — WHATSAPP MEDIANTE wa.me/



REQUISITO TÉCNICO CRÍTICO: NO UTILIZAR LA API DE WHATSAPP.



La integración será exclusivamente mediante enlaces directos "wa.me".



Número principal



"+51 974 748 986"



Número en formato internacional para el enlace:



"51974748986"



Formato obligatorio



"https://wa.me/51974748986?text=MENSAJE_URL_ENCODED"



El mensaje debe generarse en el frontend y codificarse correctamente mediante "encodeURIComponent()".



Funcionamiento



Cada tour debe disponer de un botón contextual:



- Reservar por WhatsApp.

- Consultar disponibilidad.

- Solicitar información.

- Cotizar esta experiencia.



Al hacer clic, se abrirá WhatsApp o WhatsApp Web con un mensaje preconfigurado.



Ejemplo de mensaje:



Hola, estoy interesado en el tour [NOMBRE DEL TOUR].



Fecha tentativa: [FECHA]

Número de adultos: [CANTIDAD]

Número de niños: [CANTIDAD]

Nombre: [NOMBRE]

País: [PAÍS]



Me gustaría recibir información sobre disponibilidad, precios y detalles del tour.



Gracias.



Requisitos



- El mensaje debe adaptarse al tour seleccionado.

- Los datos deben codificarse correctamente en la URL.

- Utilizar "target="_blank"" y "rel="noopener noreferrer"" cuando corresponda.

- Implementar un botón flotante de WhatsApp en todo el website.

- Mantener el botón visible sin obstaculizar el contenido.

- Utilizar el mismo sistema en los cuatro idiomas.

- En móvil, abrir la aplicación de WhatsApp cuando esté disponible.

- En escritorio, permitir que el navegador abra WhatsApp Web.



Prohibiciones



No utilizar:



- WhatsApp Business API.

- WhatsApp Cloud API.

- SDK de WhatsApp.

- Proveedores externos de automatización de WhatsApp.

- Chatbots conectados a WhatsApp.

- Webhooks.

- Sistemas de mensajes automatizados.



La reserva es una solicitud de contacto, no una confirmación automática. La disponibilidad y confirmación final deben ser gestionadas por el equipo de Waiky Adventours.



---



8. EXPERIENCIA DE USUARIO Y CONVERSIÓN



La navegación debe ser sencilla incluso para visitantes que no conocen Arequipa ni los destinos peruanos.



Navegación principal



- Inicio.

- Destinos.

- Experiencias.

- Nosotros.

- Viajes escolares.

- Contacto.

- Selector de idioma.

- CTA de WhatsApp.



Exploración de tours



Incluir filtros cuando el volumen de productos lo justifique:



- Tipo de experiencia.

- Duración.

- Dificultad.

- Destino.

- Precio, únicamente si está confirmado.



Incluir búsqueda o filtros sin recargar innecesariamente la página.



Conversión



Los botones de contacto deben aparecer en los momentos adecuados:



- Hero.

- Tarjetas de tours.

- Páginas individuales.

- Secciones de información.

- Footer.



Evitar colocar demasiados CTA compitiendo entre sí.



El objetivo es que un visitante pueda identificar una experiencia y enviar una solicitud de información en menos de dos minutos.



---



9. FOTOGRAFÍA Y CONTENIDO VISUAL



La fotografía será uno de los principales elementos de diferenciación.



Priorizar fotografías reales de:



- Volcán Misti.

- Chachani.

- Pichu Pichu.

- Coropuna.

- Mismi.

- Hualca Hualca.

- Cañón del Colca.

- Ruta del Sillar.

- Laguna de Salinas.

- Río Chili.

- Actividades de aventura.

- Experiencias de los viajeros.



No utilizar fotografías de destinos diferentes para representar un tour.



Si no hay fotografías propias, utilizar imágenes de referencia correctamente identificadas y solicitar al cliente material auténtico.



Optimizar imágenes mediante formatos modernos, tamaños adaptativos y carga diferida.



Los vídeos deben tener alternativas estáticas y no perjudicar la carga inicial.



---



10. SEO Y POSICIONAMIENTO INTERNACIONAL



Preparar el website para captar tráfico orgánico de viajeros nacionales e internacionales.



SEO técnico



- HTML semántico.

- URLs limpias.

- Sitemap XML.

- Robots.txt.

- Canonical.

- Hreflang.

- Metadatos únicos.

- Open Graph.

- Datos estructurados apropiados.

- Optimización de imágenes.

- Buen rendimiento móvil.



SEO de contenidos



Orientar los contenidos a búsquedas relevantes relacionadas con:



- Tours en Arequipa.

- Ascenso al Misti.

- Ascenso al Chachani.

- Trekking en Arequipa.

- Tours al Cañón del Colca.

- Ruta del Sillar.

- Laguna de Salinas.

- Rafting en Arequipa.

- Aventura en los Andes peruanos.



Preparar las versiones SEO en español, inglés, alemán y francés, sin traducir literalmente las palabras clave.



No crear páginas repetitivas únicamente para posicionamiento.



---



11. ANALÍTICA



Dejar preparada la integración de Google Analytics 4 y Google Search Console mediante identificadores que proporcionará el cliente.



Medir eventos como:



- Clics en WhatsApp.

- Clics en botones de reserva.

- Selección de idioma.

- Visitas a páginas de tours.

- Interacción con filtros.

- Envío de solicitudes mediante WhatsApp.



No registrar nombres, teléfonos ni otros datos personales introducidos por los usuarios en los mensajes preconfigurados.



No incluir identificadores ficticios de Analytics.



---



12. RENDIMIENTO, RESPONSIVE Y ACCESIBILIDAD



Responsive



Diseñar y probar para:



- Móviles.

- Tablets.

- Laptops.

- Monitores de escritorio.



La experiencia móvil es prioritaria.



Rendimiento



- Optimizar imágenes.

- Lazy loading.

- Minimizar JavaScript innecesario.

- Evitar librerías pesadas sin justificación.

- Cuidar Core Web Vitals.

- Evitar animaciones que bloqueen la interacción.

- Priorizar la carga del contenido principal.



Accesibilidad



- Contraste adecuado.

- Navegación mediante teclado.

- Etiquetas accesibles.

- Textos alternativos.

- Estados de foco visibles.

- Formularios correctamente etiquetados.

- Respeto por preferencias de movimiento reducido.



---



13. INFORMACIÓN PENDIENTE DE CONFIRMACIÓN



El briefing identifica datos que deben confirmarse antes de publicarse.



Entre ellos:



- Eslogan oficial.

- Correos electrónicos definitivos.

- Teléfonos definitivos.

- Precios contradictorios.

- Duraciones y horarios contradictorios.

- Datos de algunos itinerarios.

- Servicios de Cusco, Puno y Selva.

- Fotografías propias.

- Políticas de reserva y cancelación.

- Políticas legales.

- Libro de reclamaciones.

- Documentación que respalde las afirmaciones institucionales y de seguridad.

- Datos bancarios y condiciones de pago.

- Información comercial adicional.



No resolver estas cuestiones mediante suposiciones.



Preparar el website para que el contenido pueda actualizarse fácilmente desde archivos estructurados, sin modificar los componentes visuales.



---



14. ESTRUCTURA DE CÓDIGO RECOMENDADA



Organizar el proyecto de forma modular y mantenible.



Ejemplo:



"src/"



- "components/"

  - "Header"

  - "Footer"

  - "LanguageSelector"

  - "WhatsAppButton"

  - "TourCard"

  - "TourFilters"

  - "Hero"

  - "Gallery"

  - "CTASection"

- "pages/"

  - "Home"

  - "Destinations"

  - "Experiences"

  - "TourDetail"

  - "About"

  - "SchoolTrips"

  - "Contact"

  - "Legal"

- "locales/"

  - "es/"

  - "en/"

  - "de/"

  - "fr/"

- "data/"

  - "tours"

  - "destinations"

  - "experiences"

- "hooks/"

- "utils/"

- "assets/"

- "styles/"



Mantener separados:



- Componentes.

- Datos turísticos.

- Traducciones.

- Configuración.

- Rutas.

- Funciones auxiliares.



Los contenidos deben ser reutilizables y fáciles de mantener.



---



15. CRITERIOS DE ACEPTACIÓN



El proyecto solo se considera completo cuando cumple todos estos puntos:



Diseño



- [ ] Identidad visual premium y diferenciada.

- [ ] Diseño multipágina real.

- [ ] Experiencia visual cinematográfica.

- [ ] Animaciones modernas y optimizadas.

- [ ] Diseño responsive completo.

- [ ] Experiencia móvil excelente.



i18n



- [ ] Español predeterminado.

- [ ] Inglés completo.

- [ ] Alemán completo.

- [ ] Francés completo.

- [ ] Selector de idioma funcional.

- [ ] Cambio de idioma sin perder la página actual.

- [ ] URLs localizadas.

- [ ] Metadatos SEO por idioma.

- [ ] Hreflang correctamente configurado.

- [ ] Sin textos olvidados o mezclas accidentales de idiomas.



WhatsApp



- [ ] Todos los botones utilizan enlaces "wa.me/".

- [ ] Mensajes preconfigurados por tour.

- [ ] Mensajes traducidos a los cuatro idiomas.

- [ ] Codificación correcta de parámetros.

- [ ] Botón flotante funcional.

- [ ] Sin API, SDK, backend ni automatización de WhatsApp.



Contenido



- [ ] Contenido extraído del briefing adjunto.

- [ ] Sin datos inventados.

- [ ] Sin precios o itinerarios contradictorios publicados.

- [ ] Sin información pendiente presentada como confirmada.

- [ ] Sin textos o fotografías de plantillas ajenas.



Técnico



- [ ] Navegación funcional.

- [ ] Sin errores de consola.

- [ ] Buen rendimiento.

- [ ] SEO técnico.

- [ ] Accesibilidad básica.

- [ ] Estructura modular.

- [ ] Preparado para Vercel.

- [ ] Sin base de datos ni backend.



---



16. INSTRUCCIÓN FINAL DE EJECUCIÓN



No construyas una plantilla turística genérica.



Analiza primero el briefing adjunto, comprende la oferta de Waiky Adventours y desarrolla una experiencia digital coherente con una agencia de turismo de aventura que recibe viajeros de diferentes países.



Prioriza una presentación visual excepcional, una navegación intuitiva, contenido confiable, traducciones profesionales y una experiencia de reserva extremadamente sencilla.



El visitante debe poder descubrir una experiencia, comprender lo que incluye y contactar con Waiky Adventours mediante WhatsApp en pocos pasos.



El resultado debe sentirse como el website de una marca turística internacional consolidada, no como una plantilla prefabricada.

Observación: El logo también está adjuntado

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/9995db8b-6364-459e-bb43-e88a0e1d63d2).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
