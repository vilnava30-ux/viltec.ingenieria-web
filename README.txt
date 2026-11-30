VILTEC INGENIERÍA & SERVICIOS — proyecto web corregido para GitHub Pages

CONTENIDO
- index.html: página principal.
- styles.css: diseño adaptable y tipografía.
- script.js: menú móvil, año automático y animaciones.
- assets/: logotipo oficial, recursos SVG y portada suministrada.

CORRECCIONES DE ESTA ENTREGA
- Se organizó el proyecto con index.html directamente en la raíz del ZIP para facilitar su publicación en GitHub Pages.
- Se verificaron las referencias locales de CSS, JavaScript, logotipo y recursos gráficos.
- Se incorporó la portada original recibida dentro de assets/ como viltec-portada.jpg y se configuró como imagen para compartir (Open Graph).
- Se unificó el correo mostrado en la página con el destinatario del formulario: vilctec.ingenieria@outlook.com.
- El formulario conserva el envío POST a FormSubmit y no depende de Outlook instalado en el dispositivo del visitante.
- Se retiró un campo oculto de URL que no era necesario para el envío.
- Se conservaron la identidad visual, los colores y el eslogan oficial.

FORMULARIO FORMSUBMIT — ACTIVACIÓN OBLIGATORIA
El formulario envía a: vilctec.ingenieria@outlook.com
FormSubmit requiere una activación inicial del destinatario. Después de publicar el sitio, realiza un envío de prueba desde la web. Revisa la bandeja de entrada y correo no deseado del Outlook y confirma el mensaje de activación de FormSubmit. Hasta completar esa confirmación, los envíos pueden quedar pendientes.

PUBLICAR EN GITHUB PAGES
1. Descarga y descomprime este ZIP.
2. En tu repositorio de GitHub, realiza una copia de seguridad de los archivos actuales.
3. Sube el CONTENIDO de esta carpeta (index.html, styles.css, script.js y assets/) a la carpeta que GitHub Pages tenga configurada como origen. No subas una carpeta contenedora adicional.
4. Si GitHub Pages publica desde / (root), index.html debe quedar en la raíz del repositorio. Si publica desde /docs, coloca estos archivos dentro de docs/.
5. Espera la publicación y abre la web en una ventana privada.
6. Comprueba imágenes, menú móvil, enlaces, WhatsApp y formulario.

NOTA
La recepción final del correo depende de completar la activación de FormSubmit. No es posible verificar el envío real sin publicar el sitio y confirmar el correo de activación.


ACTUALIZACIÓN DEL FORMULARIO
- El formulario usa el endpoint AJAX oficial de FormSubmit para mostrar el resultado dentro de la página.
- Si se abre index.html directamente desde el disco (file://), se muestra una explicación en lugar de intentar enviar.
- Para probarlo, publica los archivos en GitHub Pages y abre la URL HTTPS.
- FormSubmit puede solicitar una confirmación inicial del correo vilctec.ingenieria@outlook.com. Revisa también Correo no deseado.
- No se ha podido confirmar una entrega real de correo desde este entorno; debe hacerse una prueba desde la web publicada.
