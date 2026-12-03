# Construcciones V & V - Sitio HTML Premium

Versión estática desarrollada con HTML5, CSS3, JavaScript y Bootstrap 5. Preparada para futura conversión a theme personalizado de WordPress.

## Páginas
- index.html
- modelos.html
- modelo-casa-40.html
- modelo-casa-60.html
- modelo-casa-70.html
- modelo-casa-80.html
- servicios.html
- contacto.html

## Cambios incluidos
- Preloader de marca.
- Animaciones suaves de entrada, contadores y barra de progreso.
- Diseño premium responsive.
- Categoría Casa Campo con V-40, V-60, V-70 y V-80.
- Categorías Mediterráneas y Modernas preparadas para seguir incorporando nuevos modelos.
- Galerías de cuatro piezas por modelo con vistas y detalles exteriores.
- Planos y datos reales extraídos de las propuestas comerciales.
- Bloques de casas personalizadas en inicio, catálogo y fichas.
- Valores referenciales desde $400.000 por m².
- FAQ por modelo, garantía, pagos por avance y zona de atención.

## Pendientes antes de publicar
1. Reemplazar 56900000000 por el número real de WhatsApp.
2. Reemplazar correo y dominio.
3. Revisar/legalizar valores antes de publicación pública.
4. Conectar formulario a backend o plugin de WordPress si no se usará WhatsApp.
5. Reemplazar o complementar galería con nuevas perspectivas reales cuando estén disponibles.

## Revisión responsive realizada
La versión fue revisada en móviles, tablets, notebooks y escritorios, incluyendo orientación vertical y horizontal. Se reforzaron:
- Grillas Bootstrap y gutters en pantallas pequeñas.
- Menú móvil con altura segura y desplazamiento interno.
- Fichas de modelos, planos, carruseles y tarjetas sin desbordamiento horizontal.
- Botón flotante de WhatsApp compacto en tablet y móvil.
- Escalado tipográfico, botones, formularios, footer y espacios verticales.
- Compatibilidad con `svh`, áreas seguras y reducción de movimiento.
- Carga del hero coordinada con el preloader para evitar un fondo vacío durante la decodificación.

Bootstrap CSS y JavaScript se incluyen localmente en `assets/vendor/bootstrap/` para reducir dependencias externas. Google Fonts y Bootstrap Icons continúan cargándose mediante CDN.

Consulta `RESPONSIVE-AUDIT.md` para ver los tamaños y pruebas ejecutadas.

## Edición y formato del código

El código fuente propio del sitio fue expandido e indentado para facilitar su lectura y modificación. Consulta `FORMATO-CODIGO.md` para mantener el mismo criterio de formato al editar HTML, CSS y JavaScript.

- Nuevo modelo incorporado: **Med - 100** (Mediterránea, 100 m², 4 dormitorios, 2 baños).

- Nuevo modelo incorporado: **MED-120** (Mediterránea, 120 m², 4 dormitorios, 3 baños).
- Valor referencial definitivo para línea **Mediterránea: $550.000 por m²** (sujeto a evaluación del proyecto).

- Nuevo modelo incorporado: **MOD-60** (Moderna, 60 m², 2 dormitorios, 1 baño y cochera para 1 vehículo).
- Valor referencial línea Moderna: **desde $600.000 por m²**.

- Nuevo modelo incorporado: **MOD-80** (Moderna, 80 m², 3 dormitorios, 2 baños, suite principal, cocina independiente y cochera).
- Nuevo modelo incorporado: **MOD-100** (Moderna, 100 m², 4 dormitorios, 3 baños, suite principal, cocina independiente, cochera y distribución en 2 niveles).


- Sección **Experiencia aplicada a distintos proyectos** incorporada en Inicio, Servicios y páginas SEO locales, con 22 alcances organizados en Viviendas, Ampliaciones y Proyectos Comerciales.
- La estructura evita presentar testimonios ficticios como reseñas reales y queda preparada para sustituir tarjetas por testimonios verificados cuando existan.


## Carrusel de testimonios
- Se reemplazó el bloque de proyectos/experiencias por un carrusel continuo de testimonios en Home, Servicios y páginas SEO locales.
- El carrusel contiene 20 ejemplos de contenido para visualizar el diseño y debe sustituirse por reseñas verificadas antes de publicar.
- Sin vínculos ni filtros; movimiento automático continuo y adaptación responsive.

## Actualización de servicios y preguntas frecuentes

- Se incorporaron ampliaciones, remodelaciones y piscinas como servicios visibles.
- Se agregaron imágenes representativas para estas nuevas líneas de servicio.
- Se creó `preguntas-frecuentes.html` y se añadió el acceso a Preguntas frecuentes en la navegación y footer.
- Las FAQ informan que las visitas a terreno para evaluar una construcción pueden tener costo según ubicación, con un máximo de $60.000, descontable del total si se contrata posteriormente el proyecto.
- El formulario de contacto ahora permite seleccionar ampliaciones, segundo piso, remodelaciones y piscinas.
