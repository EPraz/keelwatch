# Registro durable de progreso — Keelwatch

Última verificación: 2026-12-29

## Portfolio publicado #27 (2026-12-29)

- La sección de Keelwatch está publicada en [epraz.github.io](https://epraz.github.io/)
  desde `65c3be1` ([EPraz/epraz.github.io#2](https://github.com/EPraz/epraz.github.io/pull/2),
  [despliegue](https://github.com/EPraz/epraz.github.io/actions/runs/52658694414)), sin costo.
- Muestra la Overview actual, una captura nueva del conflicto y «Watch 90-second video»
  junto a «Explore demo». El enlace anterior de 4:48 ya no existía.
- En un clon limpio pasan `npm ci`, lint, tipos, convenciones y build. Ese repositorio no
  tiene comandos de formato ni de pruebas, ni gate en los PR.
- En el sitio público: las dos imágenes servidas coinciden con el repositorio (SHA-256),
  los seis destinos responden y no hay errores de consola. La sección se revisó a 375 y
  1280 px antes de publicar; no se repitieron axe ni todos los anchos de octubre.
- #31 está cerrada con aprobación del propietario: panel de carga, fallo simulado,
  reintento y cuentas demo comprobados en el sign-in público a 375 y 1440 px, sin iniciar
  sesión. Pasan sus 16 pruebas.
- Pendiente: integrar este registro y cerrar #27. Después quedan #28 y #23.

## README y video de 90 segundos (2026-12-29)

- El README pasa de 307 a unas 95 líneas: captura, demo, video, funciones, tres
  decisiones de ingeniería, estado real de la IA e instalación breve. El resto se
  conserva en `docs/local-setup.md`.
- El recorrido de 4:48 se sustituye por uno de 90 segundos con la interfaz actual.
  `product-capture` recorre Overview, pestañas de embarcación, conflicto real entre dos
  sesiones (`200`, `409`, `200`), Activity y Auditor. Reproducción comprobada en Chrome
  y Edge. No muestra la sugerencia con IA.
- El video de Maintenance (2:24) y sus seis capturas conservan la interfaz de octubre y
  ahora lo indican.
- El video se subió a GitHub desde #35 y se reproduce dentro del README; el archivo
  servido coincide con el del repositorio (SHA-256 `d65a80c0…`).
- Integrado con #35 (`830e301`).

## Datos de la demo pública (2026-12-29)

- Con aprobación del propietario se hicieron siete cambios con la API como Demo Manager,
  ensayados antes en una copia local: certificado de Beacon hasta 2027-01-28, «Test 1»
  renombrada a MV Demo Ember con certificado válido, dos planes de tripulación, fecha
  objetivo en Aurora y revisión de vencimientos. No se borró nada.
- Resultado: 1 ausente, 1 vencido, 1 próximo a vencer y 2 válidos. «Expiring soon» dura
  hasta 2027-01-28.

## Conexión directa para migraciones (2026-12-29)

- #33 está integrado en `master` (`1500490`). El primer despliegue en Render falló con
  `P1002`: `prisma migrate deploy` no obtuvo su bloqueo en 10 s. No había migraciones
  pendientes y un despliegue manual posterior funcionó.
- La conexión pasaba por el pool de Neon. Es la causa probable, no demostrada. Prisma usa
  ahora `DIRECT_URL` solo para migraciones; la API conserva `DATABASE_URL` con pool. Sin
  `DIRECT_URL`, el comportamiento anterior no cambia.
- Un proceso que indica su propia `DATABASE_URL` nunca migra la `DIRECT_URL` de `.env`.
- Pasan 272 pruebas raíz, 100 HTTP y 209 PostgreSQL (dos nuevas para esta conexión) y el
  resto del gate local. No se ha probado contra Neon.
- Prueba pública como Demo Auditor tras el despliegue: Overview, búsqueda y estado en
  Fleet, las cinco secciones de embarcación y Compliance, sin errores. No se guardó nada.
- Integrado con #34 (`a9613d2`) y desplegado. Falta confirmar en el log de Render que las
  migraciones usan el host sin `-pooler`.

## Usabilidad: Overview, Fleet y secciones de embarcación (2026-12-29)

- Alcance aprobado por el propietario: cinco mejoras de navegación y una sección de
  pulido. Sin migraciones, módulos, dependencias ni permisos nuevos.
- Overview empieza por los riesgos; cuenta y permisos quedan al final. En móvil de
  375 px los riesgos comenzaban antes a 1.616 px.
- Vessel Workspace se divide en Summary, Certificates, Crew, Maintenance y Activity,
  cada una con URL. A 375 px, «New maintenance order» pasa de 7.134 a 651 px desde
  arriba. Un borrador sin guardar se pierde al cambiar de sección.
- Fleet añade búsqueda por nombre o registro (`search`), estado de certificados y
  próxima expiración. La web pide ese estado aparte con `GET /compliance?vesselIds=…`,
  solo para la página visible: Compliance depende de Fleet y no al revés. Si esa
  petición falla, la lista sigue disponible y se reintenta solo el estado.
- Menú de escritorio fijo, títulos de pestaña por página, un formato de fecha, colores
  de estado distintos y textos más directos. Se corrigió un contraste insuficiente
  anterior en el panel de permisos.
- QA en navegador con API y base temporal reales: Manager y Auditor, 320, 375, 768, 1024
  y 1440 px sin desbordamiento, tema claro y oscuro, teclado, atrás y axe sin
  infracciones pendientes en las páginas revisadas. Los guiones `product-capture` (ensayo)
  y `maintenance-capture` se adaptaron y completan ambos recorridos.
- Pasan 272 pruebas raíz (9 CLI, 100 API, 163 React), 100 HTTP y 207 PostgreSQL, además de
  formato, lint, tipos, convenciones, variables de ejemplo, Prisma, builds y auditoría
  high. El gate de GitHub en Linux no se ha ejecutado con estos cambios.

## Auditoría de dependencias (2026-12-29)

- `npm audit --audit-level=high` pasa. Antes informaba 2 críticas, 11 altas y 15
  moderadas, todas anteriores a la sugerencia con IA.
- Dependencias directas, sin cambio de versión mayor: Nest 12.7.6, `@nestjs/config`
  12.1.1, `@nestjs/swagger` 12.1.3, Zod 4.6.7, React Router 7.18.8, Vite 8.3.8, Vitest
  5.0.5 y typescript-eslint 8.77.0. Se evitaron versiones publicadas ese mismo día o
  el anterior. No cambió código de la aplicación.
- Quedan 3 avisos moderados en `@nestjs/cli` 11, herramienta de desarrollo y build. Su
  corrección exige la versión 12 y no bloquea el gate.
- Pasan 262 pruebas raíz, 100 HTTP, 206 PostgreSQL y el resto del gate local. El flujo
  sugerencia → orden guardada funciona en navegador con proveedor simulado; también
  se comprobaron permisos, validación, cabeceras, CORS y Swagger. El gate de GitHub
  en Linux todavía no se ha ejecutado con estas versiones.
- El JavaScript principal del build de producción mide 488,01 kB (135,42 kB gzip). Las
  cifras anteriores cercanas a 772 kB procedían de un build con `NODE_ENV` de desarrollo.

## Sugerencia de mantenimiento con IA: formulario web (2026-12-29)

- Alcance: segunda parte de [ADR-0012](./flagship/architecture/decisions/0012-ai-suggested-maintenance-draft.md).
  El formulario de nueva orden ofrece un texto opcional y muestra la sugerencia como
  vista previa. Solo «Use suggestion» copia los valores al formulario; la orden se
  guarda después con el botón, los permisos y el historial existentes.
- `GET .../maintenance-orders/suggestions` indica si la función está activa, con los
  mismos permisos y sin llamar al proveedor. Si está apagada o esa consulta falla,
  el formulario normal aparece sin la caja. Al editar una orden no se ofrece.
- Un fallo, límite o espera no borra el texto ni bloquea el formulario normal. Si el
  texto no indica fecha, se conserva la que la persona haya escrito.
- QA en navegador con proveedor simulado y base temporal: sugerencia, fallo, espera de
  8 s y guardado de una orden con un único evento de creación a nombre de la persona.
  Sin desbordamiento horizontal a 320, 375, 768, 1024 y 1440 px; tema oscuro en móvil y
  claro en escritorio. Se corrigió la pérdida de foco del teclado durante la espera.
- Pasan 262 pruebas raíz (9 CLI, 99 API, 154 React), 100 HTTP y 206 PostgreSQL, además de
  formato, lint, tipos, convenciones, variables de ejemplo, Prisma y builds.
- Durante el desarrollo, dos pruebas de Maintenance anteriores a este cambio fallaron a
  veces por tiempo de espera; una de ellas también falló con el código de `5803ad9`. La
  pasada final completa no tuvo fallos, pero siguen siendo sensibles a la carga.
- Pendiente: medición con el crédito incluido y activación pública, cada paso con
  autorización.

## Sugerencia de mantenimiento con IA: endpoint del servidor (2026-12-29)

- Alcance: primera parte de [ADR-0012](./flagship/architecture/decisions/0012-ai-suggested-maintenance-draft.md).
  `POST /api/v1/vessels/:vesselId/maintenance-orders/suggestions` recibe un texto y
  devuelve un borrador o `null`. No guarda nada, no añade migraciones y está
  desactivado por defecto. El formulario web todavía no lo usa.
- El servidor exige los permisos de crear una orden, valida la respuesta del modelo
  y descarta una fecha si el texto no contiene su año. Un límite propio de 20 intentos
  por hora y proceso es independiente de la cuota de escritura demo.
- Los [40 informes sintéticos](../apps/api/evals/maintenance-suggestion/README.md) y sus
  respuestas se escribieron antes del prompt y el propietario los aceptó. No se ha
  llamado a ningún modelo real ni existe un resultado de precisión.
- Pasan 249 pruebas raíz (9 CLI, 99 API, 141 React), 98 HTTP y 206 PostgreSQL en una
  base temporal aislada, además de formato, lint, tipos, convenciones, variables de
  ejemplo, Prisma y builds.
- Pendiente: `npm audit --audit-level=high` falla por dependencias anteriores a este
  cambio; bloquearía el gate del próximo push. Después: formulario con respuesta falsa,
  medición con el crédito incluido y activación pública, cada paso con autorización.

## Carga visible del acceso demo #31/#32 (2026-10-17)

- El propietario reporta que la nota de carga pasa desapercibida y el proveedor
  parece la única opción. Solicita spec → tickets → implementación y confirma
  una entrega sin bloqueadores, probada desde sign-in con respuesta HTTP demorada.
  Se publican [spec #31](https://github.com/EPraz/keelwatch/issues/31) y
  [ticket #32](https://github.com/EPraz/keelwatch/issues/32), ambos ready-for-agent,
  con relación nativa padre/hijo. No se altera la spec padre al crear el ticket.
- Se sustituye la nota por un panel del diseño existente, con indicador visible,
  “Loading demo sign-in…” y explicación de acceso sin contraseña. Usa status
  accesible, indicador decorativo y animación desactivada con movimiento reducido.
  Conserva proveedor, roles devueltos, error/reintento y estado no disponible;
  no inicia sesiones ni mueve foco automáticamente.
- TDD: la nueva prueba falla primero ante el texto anterior y después pasa.
  Las tres suites relacionadas pasan 17 pruebas; el reintento también se prueba
  con respuesta pendiente. El [registro de QA](./flagship/DEMO_SIGN_IN_LOADING_QA.md)
  documenta 40 vistas Chrome con fronteras sintéticas, ambos temas y cinco anchos,
  teclado/foco, movimiento normal/reducido y revisión visual. Cero overflow,
  infracciones axe A/AA o excepciones runtime; no equivale a un smoke público nuevo.
- Revisión paralela desde `b03fda3`: Standards 0 hallazgos duros/heurísticos,
  Spec 0. Pasan 237 pruebas raíz (9 CLI, 87 API, 141 React), 72 HTTP, tipo,
  lint, formato, convenciones, variables de ejemplo, Prisma validate y builds
  API/web. Se conserva el aviso conocido de bundle >500 kB (771,69 kB minificado /
  206,03 kB gzip). Tras el ajuste de callbacks de prueba para lint se repiten
  el archivo afectado y typecheck; pasan. El push ejecuta el gate completo con
  PostgreSQL, migraciones limpias/seed y comprobación de drift; no se resetea
  PostgreSQL local. La spec padre permanece abierta para revisión del propietario.
- El cambio queda limitado a presentación y pruebas de sign-in. No cambia
  backend, contratos, sesiones, permisos, migraciones, datos retenidos, portfolio,
  videos, dependencias ni configuración de despliegue. La conciliación anterior
  y los pendientes #23/#27/#28 conservan su alcance.

## Conciliación del cierre de Keelwatch (2026-10-16)

- El propietario solicita conciliar entregas, roadmap e issues. Confirma que la
  publicación del portfolio se hará desde su propio proyecto, no desde Keelwatch.
  No se modifica ni publica el portfolio durante esta tarea.
- Se conservan snapshots de cuerpos/estados y relaciones nativas antes de editar.
  La [matriz de criterios y fuentes](./closure-reconciliation.md) verifica doce
  cierres: #2/#3/#1, #6/#4, #7, #12–#15/#11 y #29. #23/#27/#28
  permanecen abiertos por requisitos pendientes reales.
- Las entregas originales son ancestros del runtime publicado `ef6ee3e`, cuyo
  Quality gate completo pasa; apps, scripts, manifests y workflow siguen idénticos
  en la fuente inspeccionada `d72c896`. Las limitaciones originales de aceptación,
  muestreo y observación pública se mantienen; no se repite una medición pública.
- El pendiente renderizado de #6 queda respaldado por evidencia posterior de #14:
  180 vistas base (incluyen workspace en ambos roles, temas y cinco anchos),
  40 de seguimiento y ocho de formularios; sin overflow, axe ni errores runtime.
  Teclado de composición muestra fecha/función, Apply/Refresh y perfil con foco
  en ambos roles. Se registran hashes, alcance y fecha histórica, sin presentarlo
  como 228 vistas de composición ni un smoke público nuevo.
- Se corrigen los checks históricos de despliegue/CI de Fase 1 y composición de
  Fase 3, y los estados actuales obsoletos de Fase 7. Los párrafos de progreso
  originales se conservan como historia; no se declara cerrado todo el programa.
- Matriz publicada en `b1d3160` antes de cambiar los issues. Read-back confirma
  los doce CLOSED/completed con timestamp y cuerpo esperado, 84 criterios de
  tickets completados, nueve criterios locales completados en #23 y seis en #27.
  Quedan únicamente #23/#27/#28 abiertos; #28 conserva cuerpo/estado original,
  igual que otros quince issues ajenos al plan. No se publican comentarios ni
  se cambian títulos, labels, relaciones nativas o criterios originales.
- Revisión paralela de `b1d3160` desde `d72c896`: Standards 0 hallazgos duros o
  heurísticos, Spec 0 hallazgos. Pasan tipo/lint/convenciones, formato, 22 enlaces
  de evidencia y las 236 pruebas raíz (9 CLI, 87 API, 140 React), con el límite
  Windows ya documentado de dos workers web. La integridad de seis PNG y cinco
  assets generales sigue confirmada. `b1d3160` pasa el
  [Quality gate completo](https://github.com/EPraz/keelwatch/actions/runs/38953551800).
- El read-back `a73d959` falla después en
  [CI](https://github.com/EPraz/keelwatch/actions/runs/38953939021): 139/140 pruebas
  React pasan; una aserción de Crew observa el texto del error antes del efecto
  que mueve el foco. Se ajusta únicamente esa prueba para esperar el foco con
  `waitFor`, siguiendo el patrón existente, sin sleeps ni ampliar timeouts.
  El archivo pasa sus diez pruebas y un control negativo temporal confirma que
  sigue fallando si se suprime el foco del conflicto; el código de producción
  se restaura byte a byte. No cambian producción, scripts, manifests, workflow,
  migraciones ni portfolio. Revisión de seguimiento desde `a73d959`: Standards
  0 hallazgos duros/heurísticos, Spec 0. Pasan de nuevo las 236 pruebas raíz,
  72 de integración HTTP, tipo/lint/convenciones y formato. El push de
  seguimiento vuelve a ejecutar el gate completo.

## Integración local del portfolio #27; publicación aplazada (2026-10-16)

- La nueva invocación `$implement` continúa con #27, con #26/#30 cerradas y
  contenido aprobado. Se leen las reglas del portfolio y se inspecciona Work
  renderizado antes de editar. El repositorio `3DPortafolio` resuelve actualmente
  a `EPraz/epraz.github.io`; conserva su propio producto y ciclo de entrega.
- El checkout original tiene trabajo previo en 31 paths versionados y archivos
  sin seguimiento. Se aísla la implementación desde `98bdcfe` en la rama
  `feat/keelwatch-work-27`, worktree `.scratch/portfolio-27`. La ficha encabeza
  Work con problema, rol, contribución, evidencia y seis enlaces; reutiliza
  componentes/tokens y una captura aprobada sin alterar sus bytes. No duplica
  el caso ni añade rutas, reproductores, dependencias o infraestructura.
- Revisión de `400d4ae` desde `98bdcfe`: Standards 0 hallazgos duros/heurísticos,
  Spec 0 hallazgos de implementación. Se corrige la nota menor sobre la descripción
  heredada del grid y se documenta la constante nueva. La condición de publicación
  del ticket no está satisfecha; no se cierra #27 ni se inicia #28.
- El propietario pide expresamente no publicar todavía y dejarlo en su folder
  para seguir trabajando. No se hace push ni despliegue. Se integra el cambio
  local en `C:/Users/epile/Documents/Projects/GIT/3DPortafolio` mediante seis merges
  de tres vías y nueve archivos nuevos, sin conflictos ni staging del trabajo ajeno.
  Los commits de la feature permanecen separados en la rama aislada.
- Verificación de conservación: 91 paths ajenos conservan hashes/deleciones;
  cinco merges se revierten en memoria al borrador anterior exactamente y el
  sexto ya contenía el mismo destino Work. HEAD/índice originales permanecen
  intactos; master remoto sigue en `f2ea039`.
- El estado combinado original pasa typecheck, lint, convenciones y build.
  Chrome 155.0.8059.80 y Edge 155.0.4283.45 pasan el recorrido de Work en
  320/375/768/1024/1440, seis enlaces con Enter/foco visible, anclas bajo el header,
  movimiento reducido y cero infracciones axe A/AA. Imagen demorada o fallida
  conserva texto/enlaces y espacio reservado; no hay autoplay ni excepciones
  runtime. Los seis destinos responden 200; esto no verifica escrituras públicas.
- No hay test runner ni script de formato en el portfolio; se verifica formato
  de archivos nuevos/modificados con Prettier existente, sin añadir infraestructura
  de pruebas para contenido. Sus avisos previos de dependencias y bundle WebGL
  quedan documentados en `docs/keelwatch-integration.md` del portfolio, junto con
  fuentes, QA, límites y publicación aplazada. No se certifican Safari/Firefox,
  dispositivos físicos ni otras secciones. Keelwatch solo cambia este registro.
- La publicación anterior del README de Keelwatch, `ef6ee3e`, sí pasó el
  [Quality gate completo](https://github.com/EPraz/keelwatch/actions/runs/38947586121).
  Este registro local no representa una publicación nueva del portfolio.

## Reproductores nativos en README (2026-10-16)

- El propietario solicita reproducir ambos videos desde el README sin descargar.
  La entrada anterior enlazaba archivos del árbol del repositorio. Se añaden dos
  secciones con adjuntos nativos de GitHub en párrafos independientes, primero
  recorrido general y después Maintenance. Los enlaces iniciales llevan a esas
  secciones; transcripciones, capítulos, seis capturas y descargas originales
  siguen disponibles. No se inicia #27 ni cambia la aplicación.
- Se usa el endpoint de adjuntos observado en el código oficial de la CLI
  instalada (gh 2.102.0), con las credenciales existentes y el repositorio público
  como destino. Se suben solo los dos videos solicitados, sin crear comentarios,
  issues, releases, servicios ni costes. Solo se conservan referencias canónicas;
  las URLs firmadas temporales del render no entran al repositorio.
- Para el límite conservador de 10.000.000 bytes se crea una copia del general:
  9.396.856 bytes, H.264 Main/yuv420p, CRF 26/preset slow/faststart. Conserva
  1280×928, 30 fps, duración, 32 rótulos y seis capítulos. El original aprobado
  de 11.094.490 bytes permanece intacto; Maintenance se sube byte a byte igual.
  Fuente, hashes, parámetros y checks constan en
  `docs/flagship/media/readme-embeds.json`.
- La copia pasa decode completo y escaneo de 8.625 frames sin blancos; SSIM
  contra la fuente 0,995783 (no sustituye revisión visual), ocho frames comprimidos
  y una comparación original inspeccionados. Playback local Chrome/Edge pasa
  seeks, 32 cues y los seis capítulos con Enter, sin autoplay.
- Un GET directo a la referencia canónica del adjunto devuelve 404; la prueba
  inicial no era la ruta de reproducción. Render anónimo de GitHub genera dos
  elementos video con controles, sin autoplay, cuyas fuentes temporales devuelven
  200 y bytes/hashes coincidentes sin autenticación. Preview con ese HTML/CSS y
  fuentes reales pasa reproducción, seeks, foco y reproducción con Espacio,
  alternativas ante medio ausente
  y cinco anchos 320/375/768/1024/1440 sin overflow en Chrome 155.0.8059.80 y
  Edge 155.0.4283.45; capturas 320/1440 inspeccionadas.
- IAB no inicia su runtime en esta sesión; se reutiliza la automatización CDP de
  verificación del repositorio con perfiles anónimos. Publicado `24c872c`, la
  página real de GitHub pasa reproducción de ambos videos, Espacio, foco, seeks
  de inicio/medio/final, alternativas ante medio ausente y cinco anchos sin
  overflow en Chrome/Edge. Los enlaces iniciales desplazan a sus secciones;
  el checker se ajusta al prefijo real `user-content-` de GitHub tras detectar
  esa diferencia con su supuesto inicial. Capturas públicas 320/1440 inspeccionadas.
  No se acredita Safari/Firefox ni dispositivos físicos.
- Cambios de documentación y adjuntos; no hay pruebas de comportamiento nuevas
  que justifiquen TDD ni cambios a contratos, datos, autenticación o esquemas.
  Se conservan las revisiones/gates anteriores y se verifican formato, referencias
  e integridad de los medios originales. Formato, audit de convenciones, 175/136
  referencias y hashes de medios pasan. Revisión paralela de `24c872c` desde
  `9c822b7`: Standards 0 hallazgos duros/heurísticos, Spec 0 hallazgos. El gate
  completo de CI se ejecuta sobre la publicación; este seguimiento solo registra
  evidencia de lectura y reproducción, sin cambiar el README ni los adjuntos.

## Publicación y cierre de #30 (2026-10-16)

- La siguiente invocación `$implement`, tras la aceptación y el siguiente paso
  ya identificado, continúa con publicar/cerrar #30. Fetch confirma que la rama
  solo adelanta los siete commits de la entrega. Push normal de
  `5cb155ffb9e2d937e13550070489874538b0914d`; referencia remota leída y coincidente.
- Su [Quality gate](https://github.com/EPraz/keelwatch/actions/runs/38943530054)
  pasa completo: formato, lint, tipos, suite raíz, HTTP, PostgreSQL 17, entorno,
  convenciones, Prisma/migraciones, builds y audit sin vulnerabilidades.
  CI ejecuta `npm test` con la configuración normal; el límite local de dos
  workers y los timeouts Windows previos conservan su registro independiente.
- Los dos MP4 del SHA publicado se descargan desde GitHub con HTTP 200 y
  coinciden en tamaño y SHA-256 con los aceptados: general 11.094.490 bytes,
  Maintenance 3.396.368 bytes. Se conservan seis PNG/evidencia y fuentes separadas.
- Lectura estática pública: sign-in Vercel y CSS `index-BCJNaLHi.css` responden
  200; el CSS contiene el token warning inverso, filas Crew y comparación de
  Maintenance corregidos. No se ejecutan escrituras ni se repite un smoke completo
  de producción; esta lectura no acredita API, capacidad ni disponibilidad futura.
- [#30](https://github.com/EPraz/keelwatch/issues/30) se cierra como COMPLETED a
  las 17:59:40 UTC. Read-back confirma CLOSED; sus dependencias nativas para #27
  son #26 y #30, ambas cerradas. La aprobación editorial ya está satisfecha.
  #27 es el siguiente corte; este cierre no inicia el portfolio ni cierra #29/Fase 7.
- Se actualizan los estados durables de publicación/cierre. Las revisiones
  Standards/Spec y los gates de implementación preceden a esta publicación;
  este último cambio solo registra resultados y conserva el contenido aceptado.

## Aceptación del paquete de presentación (2026-10-16)

- El propietario responde «aceptado y revisado» tras la entrega `8b88f46`:
  README/caso, recorrido general de 4:48, Maintenance de 2:24, transcripciones,
  capturas y correcciones visuales. Queda satisfecha la aprobación editorial del
  contenido concreto; no se sustituye por aprobación del plan ni revisión de agentes.
- Se identifican los MP4 aceptados por su evidencia SHA-256:
  general `d541121c59fc11117ce4281731db54abe41d7ae28e80a4baf1b8c887fae36024`;
  Maintenance `2552ff0c28623ffb2e612fc394d1727ff079f45ea6acd38ae71dfccdcc8671d5`.
  Cada toma conserva su propia fuente, fecha y límites ya verificados.
- Lectura de GitHub: #30 y #27 siguen OPEN. La rama local está seis commits por
  delante de origin/master antes de registrar esta aceptación. No se hace push,
  cierre de issues ni integración del portfolio en este paso. La aprobación de
  contenido queda registrada; publicación/cierre de #30 preceden a #27.
- Se actualizan los estados actuales en guías, planificación y roadmap,
  conservando el historial de revisiones pendientes en entregas anteriores.
  Solo cambia documentación de aceptación; se verifican formato, enlaces y
  conservación de medios, sin repetir suites ni grabaciones ya comprobadas.

## Feedback visual y nueva toma Maintenance (2026-10-16)

- El propietario acepta la continuidad del recorrido general y solicita corregir
  el contraste de Expiring soon en paneles claros, separar las opciones de Crew
  profile y rehacer Maintenance con el mismo scroll, cursor y resaltados.
- Reproducción con componentes reales: el amarillo fijo alcanza solo 1,10:1 en
  el panel inverso claro del tema oscuro; los radios inline comparten líneas.
  Se añade un token warning-on-inverse en ambos temas y se reutiliza el token
  error-on-inverse para avisos vencidos/ausentes. El selector sigue el patrón de
  filas de Maintenance, conserva radios nativos y permite envolver nombres.
- Misma reproducción después: Expiring soon 5,36:1/10,87:1 y Expired
  5,02:1/10,09:1 en temas oscuro/claro; opciones de 44–48 px sin solaparse ni
  overflow en 320/375/768/1024/1440 px. Capturas desktop/móvil inspeccionadas,
  selección con Space/flechas, foco visible y axe del selector sin infracciones.
- Pasan lint, typecheck, convenciones, builds API/web, Prisma validate, entorno,
  72 HTTP y la suite raíz con `VITEST_MAX_WORKERS=2`: 9 CLI, 87 API, 140 React.
  Persiste el aviso de bundle (771,19 kB minificado / 205,96 kB gzip).
- No se publica ni se modifica el portfolio. El recorrido general conserva su
  archivo y procedencia; las correcciones UI pertenecen a una fuente posterior.
- La revisión de la primera toma completa descubre el Toast tapando el panel y
  los valores Previous/Current/Your draft inline. Se reproduce el solapamiento
  con el componente real; CSS dispone esos valores en filas separadas, con la
  escala tipográfica existente. Pasa en cinco anchos y ambos temas sin overflow,
  axe sin infracciones y capturas desktop/móvil inspeccionadas. El runner cierra
  el aviso con un click nativo visible después de explicar el rechazo.
- El primer intento de video se detiene sin reemplazar el medio anterior por
  una petición `/compliance` pendiente en la espera global. Dos probes de lectura
  no reproducen el atasco; se limita la espera a sesión y loader del documento
  visible, preservando el gate de recursos de esa vista. Un ensayo completo pasa,
  pero su revisión visual motiva la mejora de comparación anterior. Se conservan
  ambos esquemas, las órdenes sintéticas y los medios anteriores en scratch.
- Toma definitiva: 2026-10-16 14:07:56 UTC, aplicación
  `951ddac8474140936c8bbc9bdaed15de2ae9cf34`, orden sintética
  `53b2463a-a2f2-4d89-a2fa-67bd38104cb5`, MV Demo Aurora / `KW-970001`.
  Esquema nuevo vacío antes de doce migraciones/seeds; PostgreSQL 18.1. Las quince
  tablas public conservan counts/fingerprints. Revisiones enviadas 1/1/2, rechazo
  409, borrador retenido, Continue con Enter sin escritura, revisión final 3,
  tres eventos confirmados e incluidos en Activity, Auditor 403 sin cambio.
- Entrega 143,989 s (2:24), 3.396.368 bytes (3,24 MiB), 30 fps, 733 eventos de
  frame, dieciocho cues y cero audio. Catorce scrolls, siete clicks con hit test,
  resaltados y cursor locales; cero recargas del documento grabado y cero errores
  de runtime. Escaneo de los 4.320 frames sin blancos completos antes de copiar.
  Se inspeccionan tres hojas de toda la secuencia a 1 fps, diez detalles de cues
  y dieciséis muestras de scroll a 8 fps. No se equipara ese muestreo a reproducir
  cada instante ni el gate de blancos a una auditoría visual completa.
- Playback del archivo exacto por hash: 2026-10-16 14:11 UTC, Chrome
  155.0.8059.79 y Edge 155.0.4283.45 pasan reproducción, seeks inicio/mitad/final,
  dieciocho cues, foco, controles, sin autoplay y enlaces con medio ausente.
  Safari, Firefox y dispositivos físicos siguen sin verificar. Se actualizan
  README, caso y transcripción; seis PNG y su evidencia, así como los cinco
  assets del recorrido general, conservan sus bytes.
- Tras la mejora de comparación vuelven a pasar lint, typecheck, convenciones,
  builds y la suite raíz con `VITEST_MAX_WORKERS=2` (236 tests, React 73,40 s).
  Pasan Prisma migration diff, referencias y sincronización de transcripción/VTT;
  loading, vacío, error 503 con retry y 403 sin retry conservan feedback compartido.
  No se repite PostgreSQL completo: solo cambian presentación CSS/markup y el
  escenario real aislado ya verifica el protocolo. Se cierran solo los servidores
  temporales verificados; datos intactos y revisión editorial/publicación pendientes.
- Revisión paralela desde `a676cc8`: Standards sin incumplimientos ni nuevos
  smells; Spec detecta un hallazgo menor en dos etiquetas activas que aún dicen
  2:44. Se corrigen a 2:24 en el recorrido general y la guía de capturas,
  conservando referencias históricas de planificación. Pasan formato, 172
  referencias locales, tiempos de las dieciocho filas/cues y preservación de
  medios. Los puertos temporales 3197/5197 quedan libres. Las revisiones son
  de lectura y no repiten operaciones ni playback completo independientemente.

## Recorrido general — continuidad y feedback del propietario (2026-10-16)

- El propietario reporta la pill Expiring soon partida, un destello blanco en
  2:05 y saltos que ocultaban la preparación de la evaluación. Pide scroll fluido,
  cursor o resaltados. La muestra anterior de fotogramas aislados no detectó esos
  defectos; se amplía la verificación a continuidad y pasos visibles.
- Reproducción roja sobre el MP4 anterior: cuatro frames blancos, en
  124,83–124,92 s, 196,83 s y 215,92 s. El frame crudo 241 ya es blanco antes de
  codificar; la decodificación no muestra corrupción. El runner usaba recargas
  completas y scroll instantáneo. Se conservan MP4, frames y manifiesto anteriores
  en scratch privado; no se atribuye el defecto al supuesto missclick de terminal.
- Reproducción visual con el componente Compliance real: el span inline produce
  dos fragmentos de borde a 1024/1280 px en ambos temas. `inline-flex` y `nowrap`
  restauran una sola caja. Pasan 320/375/768/1024/1280/1440 px sin overflow;
  capturas de la tabla y las cards inspeccionadas. Corrección de aplicación en
  `7de7cf0`; no cambia API, permisos, reglas de negocio ni schema.
- El runner navega por enlaces SPA reales y conserva la misma pestaña para
  cambiar de rol. Scroll progresivo con easing, cursor visible, anillos de click y
  contornos usando colores del producto; son anotaciones locales, no funciones
  añadidas al producto. Se muestran perfil, función y ambas fechas antes de
  evaluar. El encoder conserva Maintenance a 12 fps y usa 30 fps para el general.
- El primer ensayo con ratón real descubre clicks entre las líneas de un enlace.
  Un repro mínimo sin escrituras confirma hit test falso y 149 posiciones de
  scroll. Se apunta al primer fragmento visible; mismo repro verde con click real.
  Otro ensayo vuelve correctamente a la embarcación al cambiar de rol: se corrige
  la espera del runner, que asumía Overview, conservando el comportamiento de auth.
  Ensayo completo posterior pasa; sus registros/esquema se conservan.
- Toma definitiva en otro esquema nuevo, vacío antes de doce migraciones y seeds:
  2026-10-16 13:14:05 UTC, fuente de aplicación
  `7de7cf0c9551a6a450581a1d1c9148ad6ee452bd`, MV Demo Tern / `KW-855705`.
  Duración 287,513 s (4:48), 11.094.490 bytes (10,58 MiB), 30 fps, 2.667 eventos
  de captura, 32 rótulos, seis capítulos, cero audio. Doce escrituras UI exitosas,
  orden Closed/revisión 4, cuatro eventos de orden, siete de Activity y Auditor
  403 sin cambios. Quince tablas public conservan counts/fingerprints idénticos.
- Antes de entregar se decodifican y escanean los 8.625 frames: cero imágenes de
  app completamente blancas; el escenario registra cero recargas del documento.
  El gate rechaza futuros blancos antes de sustituir los medios. Se inspeccionan
  seis hojas de toda la secuencia a 1 fps, diez detalles de rótulos/acciones y
  dieciséis muestras de scroll a 8 fps. La comprobación automatizada no sustituye
  la inspección de fluidez ni constituye una auditoría visual completa del producto.
- Playback del archivo exacto verificado por hash, el 2026-10-16 13:24 UTC:
  Chrome 155.0.8059.79 y Edge 155.0.4283.45 pasan seeks, reproducción, 32 cues,
  seis capítulos con Enter, foco, sin autoplay y alternativa ante medio ausente.
  Acompañamiento a cinco anchos sin overflow y axe sin infracciones. Transcripción,
  capítulos y procedencia se actualizan; los diez assets Maintenance conservan sus
  bytes históricos. Safari, Firefox y móviles físicos siguen sin verificar.
- Pasan lint, typecheck, convenciones, entorno, Prisma validate/diff y builds;
  persiste el aviso conocido de bundle. Las dos ejecuciones de `npm test` pasan
  9 CLI y 87 API, pero agotan esperas en dos casos React con 25 workers, incluso
  después de la captura. Los dos archivos focales pasan 10/10 y la suite React
  completa pasa 140/140 con `node ../../node_modules/vitest/vitest.mjs run
--maxWorkers=2` desde apps/web, sin modificar timeouts, tests ni configuración.
  Se registra la sensibilidad a concurrencia del runner; no se declara verde el
  comando raíz por ocultar esos fallos. Una ejecución posterior de la suite raíz
  con `$env:VITEST_MAX_WORKERS = '2'; npm test` termina con código 0: 9 CLI,
  87 API y 140 React (236 tests); React tarda 66,98 s. El límite se aplica solo
  a esa sesión mediante la variable admitida por Vitest. HTTP pasa 72/72.
  No se repite PostgreSQL completo: el cambio de aplicación es CSS y el escenario
  aislado ya se verifica. También pasan formato y comprobaciones de enlaces,
  tiempos de capítulos, WebVTT, decodificación y conservación de Maintenance.
- Revisión paralela Standards/Spec sobre la corrección: cero incumplimientos,
  cero hallazgos de especificación y cero nuevos smells que reportar. Spec
  inspecciona las seis hojas de secuencia, diez detalles y la tira de scroll;
  no repite escrituras ni reproduce independientemente el video completo.
- Se detiene solo la API temporal tras comprobar su proceso padre; el supervisor
  cierra Vite. Esquemas y datos sintéticos permanecen intactos. Aprobación del
  paquete revisado, publicación/cierre de #30 e integración #27 siguen pendientes.

## Recorrido general — entrega local #30 (2026-10-16)

- Se retoma `$implement #30` desde el trabajo existente, con base `37aded4` en
  `master`. Relectura de GitHub confirma el título “Explore Keelwatch through a
  connected product walkthrough”, sin comentarios y con su único bloqueo #26
  cerrado. Se conserva el refinamiento documental aprobado y publicado de #29/#30.
- Toma definitiva del 2026-10-16 a las 02:36:53 UTC, fuente de aplicación
  `37aded4c08e644958db0518bcbb3b27849e42863`: 249,679 segundos, 3.504.804 bytes
  (3,34 MiB), 376 eventos de frame, 28 rótulos en inglés, seis capítulos y cero
  audio. Se completa la [transcripción y procedencia](./flagship/PRODUCT_WALKTHROUGH.md)
  desde esa evidencia. README/caso presentan el producto completo primero y
  Maintenance después; conservan setup, límites y las dos decisiones técnicas.
- La toma final usa otro esquema nuevo, vacío antes de doce migraciones y seeds.
  Las acciones UI crean MV Demo Tern / `KW-882003`, certificado, perfil y
  cualificación, plan y orden. El escenario confirma Expiring soon, job exitoso,
  plan Scheduled, orden Closed/revisión 4, cuatro eventos de orden, siete de
  Activity atribuidos a Demo Manager y PUT Auditor 403 sin cambio. Se relee el
  manifiesto aislado: quince tablas public con counts/fingerprints idénticos y
  doce migraciones terminadas. No se repiten escrituras ni se resetean datos.
- Se verifica hash/tamaño del archivo exacto, decodificación completa, seis
  capítulos MP4, tiempos WebVTT y catorce fotogramas extraídos. Inspección visual
  de acciones, resultados y rótulos legibles. Los diez assets previos de
  Maintenance, incluidos MP4/VTT/evidencias y seis PNG, permanecen byte a byte
  iguales a `37aded4`; fechas y registros de ambas tomas siguen separados.
- Playback definitivo reejecutado el 2026-10-16 a las 12:42 UTC: Chrome
  155.0.8059.79 y Edge 155.0.4283.45. Pasan reproducción, seeks inicio/mitad/final,
  28 cues, seis capítulos activados con Enter sin autoplay, foco y alternativas
  ante medio ausente. Acompañamiento HTML a 320/375/768/1024/1440 px sin overflow;
  axe sin infracciones y capturas 320/1440 inspeccionadas. Safari, Firefox y
  móviles físicos no se verifican. Maintenance también pasa con `--no-write`.
- Pasan typecheck, lint, convenciones, `check:env`, Prisma validate y diff de
  migración desde vacío; `npm test` una vez: 9 CLI + 87 API + 140 React; HTTP
  72/72; builds API/web. Se conserva el aviso conocido de bundle web de 771,06 kB
  minificado / 205,94 kB gzip. No se repite la suite PostgreSQL: no hay cambios
  en app/API/schema y el escenario real ya se ejecutó sobre el esquema aislado.
- Se comprueban 193 referencias locales en trece documentos y los tres enlaces
  del acompañamiento. Demo sign-in y repositorio responden 200 mediante una
  lectura acotada por destino; esto no representa un nuevo smoke funcional,
  disponibilidad ni medición de capacidad pública.
- Pasan formato y `git diff --check`. El validador auxiliar de capítulos detecta
  solo una fila después de formatear la tabla: su patrón exigía espacios fijos.
  Se reproduce sobre el Markdown final, se corrige el lector para aceptar el
  espaciado de columnas y pasan los seis capítulos sin modificar sus tiempos.
- Revisión paralela contra `37aded4`: Spec sin hallazgos; Standards con cero
  incumplimientos documentados y una sugerencia no bloqueante de posible
  duplicación del transporte CDP entre los runners manuales. Se conserva como
  excepción acotada: las acciones de cada escenario y sus ciclos de vida son
  distintos; el grabador/encoder ya se comparte entre los dos consumidores.
  Extraer conexión común solo si estos runners siguen evolucionando evita ampliar
  esta entrega a un framework. La revisión de simplificación no cambia negocio.
  Commit local en `master`; el árbol queda limpio tras registrar esta revisión.
- La entrega conjunta queda presentada para revisión del propietario: entrada,
  caso, recorrido general y profundidad Maintenance. Aprobación editorial,
  publicación/cierre de #30 e integración #27 permanecen pendientes; no se
  contacta a reviewers ni se atribuye un CI remoto al candidato local.

## Recorrido general — implementación #30 (2026-10-15 local / 2026-10-16 UTC)

- El propietario autoriza publicar `37aded4` y cerrar #26. Push normal del SHA
  exacto; ref remota confirmada y #26 CLOSED/completed. Su
  [Quality gate](https://github.com/EPraz/keelwatch/actions/runs/38839518016)
  pasa. El bloqueo de #30 se relee cerrado y se continúa con “Explore Keelwatch
  through a connected product walkthrough”. No se aprueba el contenido para #27.
- Se preserva el trabajo documental de la entrevista y publicación de #29/#30.
  App/API/schema no cambian. Build API/web pasa con el aviso conocido de bundle.
  Se conserva una copia privada del manifiesto anterior y se prepara un esquema
  nuevo: vacío comprobado antes de doce migraciones y seeds existentes; quince
  tablas public retenidas con counts/fingerprints idénticos. API identity cotejada
  con el Demo Manager del esquema antes de cualquier escritura operativa.
- Se reutiliza el grabador de Maintenance para los dos consumidores, con destinos
  separados y límites de duración propios. La toma general añade capítulos MP4,
  WebVTT de capítulos y acompañamiento HTML portable con controles nativos;
  no es una ruta del producto ni un servicio nuevo. Maintenance conserva sus bytes.
- El ensayo real descubre selectores que no respetaban el producto: refresco de
  Compliance desmonta temporalmente resultados, Toast vive en el viewport global,
  Crew se abre desde la embarcación y Auditor conserva filtros de consulta. Se
  ajusta el runner a esas interfaces existentes, sin cambiar lógica de negocio.
  Ensayo completo pasa con doce escrituras UI confirmadas, orden Closed/revisión 4,
  cuatro eventos de orden, siete de Activity y PUT Auditor 403 sin cambios.
- La primera toma se rechaza por la ventana de 240–300 segundos antes de entregar
  MP4. Se contrastan pausas y tiempos de frames, se conservan los frames fallidos
  en scratch y se amplían pausas de lectura. El grabador conserva además su timeline
  crudo y duración real para diagnóstico. Los intentos sintéticos no se borran ni
  se reintentan automáticamente escrituras. Grabación final y playback en curso.
- Una toma completa de 250,149 s pasa encode/decode y escenario, pero la inspección
  visual detecta varias embarcaciones de ensayo con el mismo nombre en el watch.
  Se conserva el paquete verificado y su manifiesto, se cierran solo los procesos
  temporales con identidad comprobada y se prepara otro esquema vacío para la
  toma definitiva. Ningún esquema ni registro previo se borra o resetea.
- Playback de esa toma pasa Chrome/Edge, seis capítulos activados con Enter,
  cinco anchos y axe sin infracciones. El primer chequeo de Enter no enviaba el
  carácter de activación nativa; diagnóstico confirma foco y ausencia de seek.
  Se contrasta con el patrón existente de Maintenance, se añade `text: '\r'` y
  pasan los saltos reales, empezando lejos del capítulo inicial para evitar un pase
  trivial. Maintenance se reproduce en ambos navegadores con `--no-write`, sin
  alterar su evidencia histórica. La toma definitiva aún requiere nueva verificación.

## Desglose del refinamiento — `$to-tickets`, #30 publicado (2026-10-15)

- Al iniciar se lee #29 completa, incluidos comentarios (ninguno), y se verifica
  que no tiene subissues. #26 permanece OPEN y solo depende de #25, CLOSED; #27
  tiene entonces su bloqueo por #26. Se conservan los cambios documentales previos.
- Se prepara y publica [un ticket completo](./flagship/PHASE_7_OVERVIEW_TICKETS.md): recorrido
  general con verificación, captions/transcripción/capítulos y README/caso alineados.
  Subissue de #29, bloqueada por #26 y bloqueo adicional para #27,
  conservando la relación #26 → #27 y el gate humano de aprobación del contenido.
  No se necesita refactorización independiente ni tickets por capas.
- El propietario aprueba en el checkpoint el ticket único, tamaño y bloqueos,
  sin dividirlo. Se publica [#30](https://github.com/EPraz/keelwatch/issues/30)
  con `ready-for-agent`. Relectura verifica OPEN, etiqueta y cuerpo preparado;
  se omite el bloqueador textual porque la relación nativa está configurada.
- Relaciones verificadas: #29 contiene #30; #30 bloqueada solo por #26;
  #27 bloqueada por #26 y #30; #28 sigue bloqueada por #27. Cuerpos/estados de
  #23/#26/#27/#28/#29 coinciden con snapshots previos. #26 sigue OPEN, por lo
  que #30 no está desbloqueada. No se cierra ninguna issue ni se inicia implementación.
- Pasan formato y `git diff --check`; siete documentos y 92 referencias locales
  sin destinos ausentes. Cuerpo de publicación preparado con 13 criterios de
  aceptación. Especificación, planificación, desglose y roadmap locales enlazan
  la publicación; el gate humano de contenido antes de #27 sigue pendiente.

## Refinamiento publicado — `$to-spec`, #29 (2026-10-15)

- Se publica la [especificación del recorrido general](./flagship/PHASE_7_OVERVIEW_SPEC.md)
  como refinamiento separado de #23: 36 historias, guion, cobertura, formato,
  texto alineado, decisiones y verificación. Se conservan los cinco documentos
  locales del acuerdo previo y el commit local `37aded4` de Maintenance.
- Se leen tracker, triage, vocabulario y ADRs aplicables, además de #23/#26/#27 y
  listado de issues abiertas. Antes de publicar no hay refinamiento equivalente;
  #23, #26 y #27 siguen OPEN. El propietario confirma la frontera de verificación
  exigida por la skill y se continúa con la publicación solicitada.
- Frontera propuesta: recorrido visible del evaluador con contraste real
  app/API/PostgreSQL; reutilizar captura/playback/pruebas existentes, sin API de
  pruebas nueva ni assertions de prosa. Se publica
  [#29](https://github.com/EPraz/keelwatch/issues/29) con `ready-for-agent`.
  Relectura verifica OPEN, etiqueta y cuerpo idéntico tras normalizar saltos de
  línea. #23/#26/#27/#28 mantienen cuerpos y estados frente a snapshots previos.
- Pasan estructura de siete secciones y 36 historias consecutivas, formato y
  referencias locales. El chequeo auxiliar inicial solo reconocía actores «As a»
  o «As an» y omitía «As the owner»; se verifica la causa y se corrige el patrón,
  sin cambiar las historias para acomodar el chequeo. No se ejecutan app/pruebas
  de negocio por esta publicación documental. Desglose de implementación pendiente
  de `$to-tickets`; no hay tickets nuevos, relaciones, cierres ni implementación.

## Refinamiento de la presentación — alcance confirmado (2026-10-15)

- Con `$grill-with-docs`, el propietario señala que el video de Maintenance no
  permite apreciar todo el producto y confirma dos piezas: recorrido general
  primero y Maintenance como profundidad. Aclara que «crear cliente» era un
  ejemplo impreciso; la petición es mostrar funciones construidas. Acuerdos y
  puntos abiertos en el [registro de planificación](./flagship/PHASE_7_PLANNING.md#refinamiento-de-presentación--2026-10-15).
- Se contrastan rutas, modelo y componentes actuales de Fleet, Compliance, Crew,
  Maintenance, Access, Audit y Overview. El propietario confirma cobertura mínima
  de todas las áreas con acciones/resultados, una embarcación como hilo conductor
  y datos preparados donde ayuden. Confirma video sin voz, explicaciones en inglés,
  transcripción y capítulos. Finalmente confirma duración objetivo 4–5 minutos,
  guion orientativo de 4:45 y ajuste de README/caso para presentar primero el
  producto completo y después Maintenance. Entendimiento compartido cerrado.
- Se consolidan especificación, planificación, alcance adicional en el desglose
  y roadmap locales. Próxima entrega: recorrido general y texto alineado, antes
  de #27 y de aprobar el paquete revisado. GitHub conserva el alcance/relaciones
  originales; no se publica ni modifica ninguna issue. El video de #26 conserva
  su alcance y evidencia. No se graba, cierra #26 ni integra el portfolio durante
  esta entrevista; la aprobación del contenido conjunto sigue pendiente.

## Video accesible del recorrido Maintenance — #26 (2026-10-15)

- El propietario autoriza publicar `958fa2d` y cerrar #25. Push normal a `master`;
  lectura de ref confirma `958fa2da2374cef320d109a6c41f9cea770a4b4a`, issue CLOSED
  y bloqueo de #26 satisfecho. El [Quality gate de #25](https://github.com/EPraz/keelwatch/actions/runs/38756781686)
  figura completed/success. No se atribuye ese CI a #26 ni a un smoke público.
- `$implement` continúa con #26, “Watch the Maintenance story as an accessible
  short video”, sobre `958fa2d`, con árbol limpio. Se entrega
  [video y transcripción](./flagship/MAINTENANCE_VIDEO.md), MP4 con rótulos en inglés,
  WebVTT y evidencia JSON, enlazados desde README/caso/recorrido. Se conservan
  intactos los seis PNG y su procedencia anterior. Aprobación del paquete antes
  del portfolio pendiente; no se inicia #27 ni se cierra #26.
- Se reusa el runner de #25 con modo `--video`: app/API/PostgreSQL reales, esquema
  nuevo `kw_capture_…` comprobado vacío antes de doce migraciones y seeds sintéticos.
  Identidad de API contrastada con el User aislado antes de escribir. La aplicación
  no cambia; los helpers comprueban revisión 1 compartida, confirmación de 2,
  rechazo 409, borrador retenido, revisión sin escritura, guardado explícito de 3,
  tres eventos exitosos, IDs coincidentes en Activity y lectura/denegación 403 Auditor.
- Chrome headless registra frames reales durante escritura gradual, scroll,
  cambios de pestaña y pausas explicativas. FFmpeg mantiene cada frame hasta
  su siguiente cambio, añade una banda de rótulos fuera del área de la app y
  codifica H.264 Main/yuv420p/MP4 faststart sin audio. No es un slideshow de los PNG
  previos, no se mockea HTTP/DOM ni se usa la grabación como medida de latencia.
- FFmpeg no estaba instalado: descarga gratuita de `imageio-ffmpeg==0.6.0` desde
  PyPI y extracción en `.scratch` ignorado, sin instalación global/dependencia de
  proyecto. Se registra hash del wheel y versión FFmpeg 7.1; no se crea servicio,
  hosting, uploader, cuenta ni gasto. Codificación/decodificación se completan en
  staging antes de reemplazar el paquete entregado; el checker debe confirmar la
  reproducción del nuevo archivo, cuyo estado empieza pendiente.
- La primera toma termina por espera de recursos no asentados, antes de generar
  MP4. Se instrumentan rutas pendientes sin cabeceras/tokens y la siguiente toma
  completa no reproduce el bloqueo, sin ampliar timeouts. Las órdenes de los
  intentos quedan en el esquema sintético. La toma final vuelve a comprobar el
  409 explícito y el pipeline con staging. Los fallos no se presentan como pases.
- Un chequeo auxiliar intentó deducir el 403 desde el log del handler; se verifica
  que PermissionGuard lo rechaza antes del interceptor. La evidencia de 403 es
  la respuesta comprobada por el cliente HTTP y las relecturas posteriores, no
  una línea de ese log. Los dos PUT confirmados y el 409 sí se contrastan allí.
- El paquete de media y sus frames se inspeccionan visualmente; la transcripción
  explica títulos, revisiones, cuenta compartida, responsable distinto de CrewMember
  y límites. Checker HTTP local con controles nativos prueba Chrome/Edge, seek,
  progreso de reproducción, WebVTT, foco y enlaces cuando el medio no está disponible.
  No se agrega un reproductor/ruta al producto; otros navegadores/dispositivos
  permanecen sin verificar. Autoplay ausente y alternativas de texto intactas.
- Pasan typecheck, lint, build API/web, convenciones, `check:env`, Prisma validate
  y diff de migración desde vacío. `npm test` una vez: 9 CLI + 87 API + 140 React;
  HTTP local 72/72. Bundle conocido: 771,06 kB minificado / 205,94 kB gzip.
  No se repite la suite PostgreSQL completa ni los 92 Maintenance de #25: app,
  contratos y schema no cambian; el escenario real se re-ejecuta sobre otro esquema.
- Toma final: 2026-10-15 15:18:55 UTC; fuente de aplicación `958fa2d`, PostgreSQL
  18.1, Chrome 155.0.8059.79, 186 eventos de frame. MP4 de 164,42 segundos,
  1280 × 928/12 fps, 1.181.842 bytes (1,13 MiB), dieciocho rótulos y cero audio.
  Decodificación completa y once frames representativos inspeccionados. Chrome
  y Edge 155.0.4283.45 reproducen el archivo exacto verificado por hash, buscan
  principio/mitad/final, cargan los dieciocho cues y conservan las alternativas
  cuando el medio falla. Transcripción ajustada a los tiempos de esta toma.
- Revisión paralela Standards/Spec sobre `958fa2d`: Standards sin hallazgos;
  Spec detecta un timestamp final incorrecto en la transcripción. Se corrige a
  02:36, se uniforma el inicio del capítulo 403 a 02:26 y la relectura dirigida
  confirma cero hallazgos restantes. No quedan hallazgos de ninguno de los ejes.
- Pasan formato y `git diff --check`; 120 referencias locales, hash/tamaño del
  MP4, coherencia de WebVTT y seis PNG idénticos byte a byte a `958fa2d`. Tras
  verificar la identidad del proceso temporal, se detiene la API y su supervisor
  cierra Vite; puertos 3197/5197 sin listeners. La comprobación final confirma
  quince tablas retenidas idénticas y doce migraciones. Commit local de #26;
  publicación, cierre del ticket y aprobación del contenido conjunto pendientes.

## Recorrido real y capturas de Maintenance — #25 (2026-10-15)

- El propietario autoriza publicar `344a107` y cerrar #24. Push normal a `master`;
  API de GitHub confirma el SHA completo y el estado CLOSED/completed. Se lee
  después el bloqueo de #25 y se comprueba #24 cerrado. La aprobación editorial
  antes del portfolio sigue pendiente; cerrar el ticket de borrador no la sustituye.
  El [Quality gate de `344a107`](https://github.com/EPraz/keelwatch/actions/runs/38752556214)
  figura completed/success; no corresponde al candidato local de #25 ni a un smoke.
- `$implement` continúa con #25, “Follow a reproducible Maintenance journey with
  real contextual captures”, desde `344a107`, con árbol limpio. Se entrega el
  [recorrido en inglés](./flagship/MAINTENANCE_JOURNEY.md) y seis PNG originales,
  enlazados desde entrada/caso, con contexto, alt text, reproducción y límites.
- App React, API NestJS y PostgreSQL reales. El servidor conectado informa 18.1;
  no se confunde con PostgreSQL 17 de CI. Un esquema local `kw_capture_…` aleatorio
  se comprueba vacío/efectivo antes de sus doce migraciones y seeds existentes.
  Antes de la escritura operativa se compara el User ID de `/access/me` con el
  Demo Manager recién sembrado en ese esquema. Se rechazan URLs remotas.
- Dos pestañas leen revisión 1; la primera confirma 2, la segunda recibe 409,
  conserva su título y compara valores. Continuar mediante Enter no escribe;
  guardar explícitamente confirma revisión 3. El historial tiene creación y dos
  actualizaciones, todas por Demo Manager; Activity incluye sus mismos eventos.
  Auditor consulta revisión 3 sin formulario; un PUT suyo devuelve 403 y no cambia
  revisión ni historial. No se atribuye identidad individual a visitantes.
- Captura final: 2026-10-15 14:50:35 UTC, Chrome 155.0.8059.79 headless,
  1440 × 1100, seis imágenes de aproximadamente 665 KiB en total. Inspección visual
  individual; sin mocks, edición de imágenes, API de pruebas o credenciales en el
  paquete. El propietario autoriza headless tras comprobar que la herramienta
  de navegador no dispone de Chrome/IAB conectados. Los scripts usan Chrome ya
  instalado; manifest, claves, perfiles y logs quedan ignorados en `.scratch`.
- La preparación inicial detectó resolución incorrecta de Prisma fuera de su
  workspace, antes de escribir; se usa la resolución de API existente. El primer
  arranque rechazó subjects vacíos; el proceso ahora usa valores sintéticos válidos.
  La primera captura mostró suspensión de frames en pestaña de fondo; se activa
  la pestaña antes de capturar. Activity se encuadra por su `aria-labelledby` exacto
  después de completar las cargas de las secciones anteriores. Reintentos
  conservados dentro del esquema aislado, sin limpiar órdenes o historial.
- La inspección inicial de resize inmediato informó ancho 343 px a 320 px.
  No se reproduce tras esperar el recálculo: Auditor sin overflow de documento en
  320/375/768/1024/1440 px. Se conserva la comparación inline densa del producto;
  no cambia UI ni se declara un pase responsive/WCAG completo. Cero excepciones
  de runtime del navegador durante la captura, con reduced-motion emulado.
- Pasan `npm test` una vez (9 CLI + 87 API + 140 React), `test:integration` 72/72
  y las tres suites PostgreSQL Maintenance 92/92, ejecutadas con un worker solo
  contra el esquema aislado. Cubren carreras, stale/no-op, rollback e historial;
  los ERROR intencionados corresponden a auditoría fallida en los tests de rollback.
  No se declara ejecutada la suite PostgreSQL completa ni un smoke público nuevo.
- Pasan typecheck, lint, build web/API, `check:env`, convenciones, validación Prisma
  y diff de migración desde vacío. El build conserva el aviso conocido de bundle
  771,06 kB minificado / 205,94 kB gzip. La preparación prueba replay de las doce
  migraciones únicamente en el esquema nuevo; no se migra la base pública/retenida.
- Fingerprints SHA-256 y conteos de las quince tablas `public`, incluido ledger
  Prisma, coinciden antes/después de preparación y pruebas. Sin reset, truncate,
  borrado, servicios, gastos ni cambio de comportamiento. Aprobación de
  caso/entrada/capturas pendiente antes de #27. No se inicia #26 ni se cierra #25.
- Pasan formato y `git diff --check`; 104 referencias locales de los documentos
  afectados y firmas PNG/dimensiones/tamaños de los seis assets (680.690 bytes)
  verificados. Revisión paralela contra `344a107`: Spec, cero hallazgos;
  Standards detecta una ruta que dejaba API viva si fallaba la inicialización de
  Vite. Se reproduce en fixture temporal sin datos operativos (rojo), se inicializa
  Vite antes de lanzar API bajo limpieza común y se comprueba la misma fixture
  (verde, sin child/puerto retenido). Arranque real posterior: readiness/web 200;
  lint focal pasa. Revisión de seguimiento: Standards cero hallazgos pendientes,
  cero smells; Spec cero hallazgos. No hace falta repetir las suites de aplicación
  por esta corrección del helper. Procesos temporales cerrados, puertos 3197/5197
  sin listeners y quince tablas retenidas nuevamente idénticas. Commit local en
  la rama actual, sin push de #25, cierre de issue ni inicio del video.

## Entrada y caso editorial — #24 (2026-10-14)

- `$implement` toma #24, «Present Keelwatch through a concise README and editorial
  case», primer ticket con cero bloqueadores nativos, sobre baseline `2c5af16`.
  El árbol comienza limpio. Se leen criterios, fuentes de producto, glosario,
  casos existentes y ADRs; no se infieren nuevas decisiones de arquitectura.
- El README abre con problema, flujo demostrable, rol/alcance personal, demo,
  caso/código y ruta técnica. Conserva instrucciones de inicio, configuración,
  permisos, límites, calidad y despliegue, sin introducir assets inexistentes.
- Se entrega el [caso editorial en inglés](./flagship/CASE_STUDY.md): Maintenance
  principal, revisión/row lock y transacción con AuditEvent, alternativas/costes,
  evidencia y límites. Crew queda como caso secundario enlazado. No se usa mínimo
  de palabras ni se duplican las explicaciones técnicas completas.
- Se contrastan SQL/transaction client, revisión de formulario y writer de Audit
  con las afirmaciones. Una lectura HEAD acotada obtiene 200 del sign-in público;
  GitHub confirma URL/homepage del repositorio público. Esto valida destinos, no
  vuelve a probar el flujo productivo, permisos, sesión ni base pública.
- Contenido entregado para revisión; aprobación del propietario pendiente. No se
  integra el portfolio, crea media ni inicia #25–#28. No se cierran issues ni se
  interpreta la aprobación del plan como aceptación del contenido entregado.
- Pasan formato, lint, tipos, `audit:conventions`, builds web/API, `check:env`,
  validación Prisma y diff de migración desde vacío, sin ejecutar SQL contra datos
  retenidos. Referencias: 539 destinos/anclas locales válidos; trece diagramas sin
  modificaciones, por lo que no se vuelve a renderizarlos. Se conserva el aviso
  conocido del bundle de 771,06 kB minificado / 205,94 kB gzip.
- `npm test` ejecutado una vez: CLI 9 y API 87 pasan; React presenta 13 fallos de
  timeout/espera con la ejecución concurrente inicial. Se inspeccionan logs y el
  diff exclusivamente documental: formulario Maintenance aislado 7/7 y suite React
  completa 140/140 con `node ../../node_modules/vitest/vitest.mjs run --maxWorkers 1`
  desde web, sin modificar assertions, configuración ni timeouts. Las pruebas
  verificadas suman 236; `test:integration` agrega 72/72 HTTP locales. Se registra
  la incidencia en vez de declarar que el comando inicial pasó.
- No se repite `test:postgres`, migrate-deploy/seed ni pruebas contra el proveedor:
  código, schema y migraciones no cambian. La última evidencia PostgreSQL completa
  corresponde al [CI de `2c5af16`](https://github.com/EPraz/keelwatch/actions/runs/38675836079),
  no a una ejecución nueva en esta entrega. TDD no añade tests de texto literal:
  el corte es documental y la spec aprobada exige comprobar fuentes/referencias.
- Revisión paralela sobre baseline `2c5af16`: Standards, cero incumplimientos y
  cero posibles smells; Spec, cero omisiones, desviaciones o afirmaciones erróneas.
  Los revisores comprueban el diff y sus fuentes, no certifican los gates. El
  resultado queda en la rama actual mediante commit local; sin push ni cierre de
  #24, y aprobación del contenido pendiente antes de #27.

## Publicación aprobada de Fase 7 — #23 y #24–#28 (2026-10-14)

- El propietario responde «acepto» al desglose, dependencias y verificación.
  Se publica la [spec #23](https://github.com/EPraz/keelwatch/issues/23) y cinco
  subissues con `ready-for-agent`: [#24](https://github.com/EPraz/keelwatch/issues/24)
  entrada/caso, [#25](https://github.com/EPraz/keelwatch/issues/25) recorrido/capturas,
  [#26](https://github.com/EPraz/keelwatch/issues/26) video accesible,
  [#27](https://github.com/EPraz/keelwatch/issues/27) portfolio y
  [#28](https://github.com/EPraz/keelwatch/issues/28) revisión externa/cierre.
- Lectura posterior verifica cuerpos, seis etiquetas, seis estados OPEN, las cinco
  relaciones nativas de subissue y cuatro bloqueos #24 → #25 → #26 → #27 → #28.
  El cuerpo del padre coincide con la spec y no se reescribe ni cierra. La primera
  comparación detecta únicamente CRLF/LF de GitHub; se comprueba igualdad tras
  normalizarlos y se continúa desde #23 sin crear un duplicado.
- El [desglose durable](./flagship/PHASE_7_TICKETS.md) enlaza las issues reales.
  #24 es la única tarea actualmente sin bloqueadores. La aprobación del contenido
  entregado sigue siendo requisito adicional de #27. No se inicia implementación,
  cambia el portfolio ni contacta a reviewers con esta publicación.
- Formato y comprobación de referencias locales pasan; no cambia código, schema
  ni diagramas. Los registros de cierre de Fase 6 y alcance/tickets de Fase 7 se
  publican como seguimiento documental, sin afirmar un nuevo smoke de la app.

## Desglose propuesto de Fase 7 — pendiente de aprobación (2026-10-14)

- El propietario solicita `$to-tickets`. Se leen las reglas de tracker/etiquetas
  y el estado actual: aún no existe una issue pública de Fase 7. Se conserva la
  especificación local y su checkpoint de verificación pendiente.
- Se redactan los [cinco tickets completos](./flagship/PHASE_7_TICKETS.md):
  T1 entrada/caso editorial; T2 recorrido real aislado con 4–6 capturas;
  T3 video accesible; T4 integración destacada en Work; T5 feedback externo real
  y verificación final. Dependencias inmediatas en cadena, sin repetir transitivas.
- Cada entrega es verificable por sí misma. T2 usa el relato de T1, T3 convierte
  el escenario comprobado en video y T4 usa el paquete completo. La aprobación
  del contenido entregado permanece como requisito explícito independiente para T4.
- Antes de publicar se presenta el desglose para aprobar granularidad, bloqueos y
  fusiones/divisiones, junto con el enfoque de verificación pendiente de la spec.
  No se publican issues, modifican padres ni ejecuta la fase en este paso.
- Prettier, `git diff --check` y verificación de 525 referencias/anclas locales
  pasan. No se añaden pruebas de comportamiento para un desglose documental;
  los trece diagramas y el código de aplicación permanecen sin cambios.

## Especificación de Fase 7 — síntesis de alcance (2026-10-14)

- El propietario solicita `$to-spec` tras cerrar las decisiones Q1–Q11 y aclarar
  el criterio editorial: 800–1.200 palabras es orientación, no mínimo ni gate.
  Se consolida la [especificación](./flagship/PHASE_7_SPEC.md) con las siete
  secciones del flujo, 26 historias y criterios observables.
- Conserva contenido primero, aprobación del caso/entrada antes del portfolio,
  Maintenance principal y Crew enlazado, captura local real/aislada, video sin voz
  de 2–3 minutos, subtítulos/transcripción, 4–6 capturas y ficha destacada en Work.
  La revisión externa real coordinada por el propietario cierra la fase.
- La verificación propuesta usa el recorrido del evaluador como frontera visible
  y reutiliza las pruebas de Maintenance de recuperación, carrera y rollback.
  El checkpoint obligatorio de `to-spec` espera confirmación antes de publicar.
  No se añaden APIs, comportamiento, tests de prosa ni cambios al portfolio.

## Publicación autorizada de Fase 6 e inicio de Fase 7 (2026-10-14)

- El propietario pide «procede con la publicación y seguimos con
  `$grill-with-docs`». Se verifica remoto/rama y ausencia de cambios ajenos;
  `origin/master` está diez commits detrás, sin divergencia. Push normal de
  `97bcbcb` a `d68a679`, únicamente el paquete documental y sus registros.
  Git y API de GitHub confirman el SHA remoto completo
  `d68a67913f548dc0943a6448aca10987eb52bfd1`.
- [Quality gate 38671977666](https://github.com/EPraz/keelwatch/actions/runs/38671977666)
  pasa sobre ese commit. Incluye 236 pruebas CLI/API/React, 72 HTTP y 206
  PostgreSQL; migraciones desde cero/seed sintético en PostgreSQL 17 efímero,
  formato, lint, tipos, entorno de ejemplo, convenciones, Prisma, builds y audit
  sin vulnerabilidades. Es evidencia nueva de CI, no del proveedor o base pública.
  Se conserva el aviso conocido de bundle >500 kB.
- El propietario confirma «Sí, aceptar y cerrar». Se marcan los criterios
  completados y cierran #17–#21, se comprueba ausencia de bloqueadores abiertos de
  #22 y después se cierran #22 y #16; lectura posterior confirma los siete CLOSED.
  Fase 6 publicada/aceptada. No se confunde este resultado con un nuevo smoke o
  despliegue comprobado de la API.
- Se leen `grill-with-docs`, `grilling` y `domain-modeling`. El propietario confirma
  Fase 7 pública, todo el alcance con contenido primero, y entrada breve para
  recruiter/hiring manager con profundidad accesible para engineers. La práctica
  personal permanece privada. También confirma video de 2–3 minutos + 4–6 capturas,
  revisión externa coordinada por el propietario al cierre, Maintenance principal
  y captura local aislada con app/API/PostgreSQL reales; primera versión sin voz,
  con subtítulos/transcripción. Se registra la
  [entrevista en curso](./flagship/PHASE_7_PLANNING.md); no se implementa
  la fase ni se modifica el repositorio independiente del portfolio.
- Formato y `git diff --check` pasan; referencias locales se revalidan. No se
  añaden pruebas para cambios de estado/registro. Los diagramas/protocolos de
  Fase 6 permanecen sin cambios desde la revisión publicada.

## Evolución condicionada y verificación conjunta — #22 (2026-10-14)

- La nueva invocación `$implement` continúa con #22, recomendado al cerrar #21,
  “Explain evidence-conditioned evolution and verify the public package”, desde
  `df0f2c9` en `master`. Se entregan [EVOLUTION](./flagship/EVOLUTION.md) y el
  [registro de verificación en inglés](./flagship/EVIDENCE_VERIFICATION.md),
  integrados en la [entrada del reviewer](./flagship/README.md), mapas, índice de
  ADRs, planning y roadmap. Maintenance/Crew conservan el papel central.
- D=10/100 multiplica únicamente el vector sintético de seis tablas del seed:
  33 → 330 → 3.300 filas; no inventa tamaños de Audit, runs, bytes o dataset vivo.
  Se separa distribución uniforme de historia concentrada por recurso. C=1/10/100
  cuenta solicitudes API simultáneas, no solicitudes por segundo, visitantes,
  tokens o Users; se mantienen las dos DemoAccounts y el acceso compartido.
- Contraste offline del artefacto #15: 30 intentos = 6 bootstrap + 24 escenario,
  29 GET + 1 emisión; 0 errores/30 echoes, 78.513,73 ms. Se conservan entorno,
  dataset observado distinto del seed, método de tiempo cliente, muestras n=1/5,
  p95=max con cinco muestras y espera inicial live de 52.422,32 ms separada de
  ready/lecturas. No se deduce SQL lento, wake-up confirmado o capacidad mayor.
- Cada cambio considerado identifica presión, evidencia, condición, alternativas
  y consecuencias: consultas/índices/paging, trabajo transaccional/locks, pool,
  presupuestos/propiedad de jobs y cache/invalidation. Orden razonado condicionado:
  localizar presión, reducir trabajo demostrado, tratar recurso real, resolver
  corrección entre procesos antes de distribuir y evaluar cache solo con evidencia.
  Casos explican cuándo otro hallazgo cambiaría el orden o justificaría no cambiar.
- El registro integra trazabilidad para los trece diagramas y los mecanismos de
  mapa/datos, Maintenance, Crew, Access, rollback y reconciliación. Revisa SQL y
  Prisma, contratos seleccionados, protocolos de aplicación, salud/proveedor,
  atribución, vocabulario y unidades. Se marcan como históricos los hallazgos de
  la entrevista para no describir como actuales las omisiones anteriores a #17.
- ADRs 0001–0008 conservan contenido exacto respecto de `748310a`; 0009–0011
  conservan baselines/etiquetas retrospectivas. No se añade ADR para hipótesis ni
  se adopta identidad, tenant, recuperación, infraestructura o índice nuevo.
- Mermaid 11.12.0/Chrome headless renderiza los trece diagramas; todos se inspeccionan
  en PNG/SVG, legibles y sin recortes. Revisión ampliada de targets/anclas incluye
  todo Markdown de flagship/ADRs y contexto local: 507 referencias/anclas en 37
  documentos, sin fallos.
  Referencias PostgreSQL 17 EXPLAIN/actividad consultadas para conceptos, no como
  evidencia de planes o estadísticas recolectadas. No se accede a PostgreSQL vivo.
- Typecheck y test focal de cobertura (18 casos) pasan. `npm test` pasa una vez al
  cierre (9 CLI HTTP local, 87 API, 140 React), junto con lint/convenciones, Prisma
  validate/migration diff y builds. Formato y `git diff --check` pasan.
  `$code-review` contra `df0f2c9` con dos agentes independientes: Standards 0
  hallazgos/0 smells; Spec 0 hallazgos, sin requisitos parciales, afirmaciones
  incorrectas ni scope creep. Se mantiene el aviso conocido de bundle >500 kB.
- Los bloqueadores nativos #17–#21 siguen abiertos en GitHub al consultar: sus
  entregables se verifican por commits locales, sin declarar cerrado/desbloqueado
  el tracker. El paquete técnico público queda implementado localmente; publicación,
  reconciliación del tracker y aceptación del propietario siguen separadas.
  La práctica privada no es requisito de aceptación y no se prepara/publica aquí.
- Solo documentación: sin runtime, schema, optimizaciones, tests nuevos espejo,
  carga pública de 10/100, simulacros, keep-alives, servicios, gasto o despliegue.
  HTTP/PostgreSQL de aplicación, estado/replay de migraciones, entorno/OIDC y QA
  viva no aplican a este cambio; sus resultados previos siguen siendo históricos.
  La comprobación del paquete no acredita capacidad, disponibilidad, recuperación
  distribuida ni estado actual de proveedores. No se inicia Fase 7.

## Rollback de auditoría y reconciliación — #21 (2026-10-14)

- La nueva invocación `$implement` continúa con #21, recomendado al cerrar #20,
  “Explain audit rollback and Compliance reconciliation limits”, desde `e24d316`
  en `master`. Se entregan dos casos independientes en inglés:
  [rollback de auditoría](./flagship/AUDIT_ROLLBACK_CASE.md) y
  [reconciliación/reinicio](./flagship/RECONCILIATION_CASE.md), con enlaces desde
  entrada, arquitectura, datos, índice de ADRs, planning y roadmap.
- El primero sigue el mismo TransactionClient desde cambio Fleet/Crew/Maintenance
  hasta append esperado y commit o excepción/rollback. Distingue tests con writer
  rechazado de la fixture HTTP/PostgreSQL, conservación de datos/revisión/estado y
  rechazo sin nuevo hecho exitoso. Activity atribuye a cuenta, no a visitante;
  metadata se elige por caller, sin prometer scrubber universal, ledger inmutable
  o event sourcing. Correlación no es una key de idempotencia; pérdida de respuesta
  cerca de commit no prueba rollback. Presupuesto y logs no son transaccionales.
- El segundo sigue evidencia/UTC/conditionKey, enqueue nuevo/reusado, cadena de
  promesas por proceso y reconciliación/completado atómicos. Retiene condiciones,
  actualiza reason/asOf, crea nuevas y resuelve ausentes. Los índices parciales
  limitan filas activas, no conceden propiedad exclusiva a un worker. markRunning
  admite RUNNING: otro proceso puede ejecutar el mismo run; no hay fencing/lease.
- Quedan explícitos trabajo varado tras interrupción, ausencia de scan/scheduler
  al arrancar y retrigger mediante POST permitido, que vuelve a programar un run
  activo. markRunning está fuera del try; guardar FAILED es otra escritura que
  también puede fallar. No se atribuyen reintento automático, plazo terminal,
  ejecución distribuida segura ni garantía ante pérdida del proveedor.
- La UI espera con un máximo de 30 lecturas y pausas de 250 ms más tiempo de red;
  timeout/abort del cliente no cancelan el job. El retry del error recarga watch.
  Se separan respuesta 202, último run persistido y Toast del trigger observado.
  Logs/correlación y live/ready ayudan a interpretar fallos, sin métricas/trazas
  exportadas ni inferencia de suspensión de Neon o disponibilidad Auth0.
- [ADR-0011](./flagship/architecture/decisions/0011-local-notification-runner-and-atomic-reconciliation.md)
  registra retrospectivamente el runner existente, su atomicidad y alternativas
  actuales. Cambiar recuperación/propiedad sería otra decisión; no se inventan
  motivos históricos ni se modifican ADRs previos. La transacción crítica ya se
  sostiene en ADR-0002. Referencias conceptuales PostgreSQL 17 consultadas hoy.
- Se renderizan trece Mermaid con Mermaid 11.12.0/Chrome headless. Las dos
  secuencias nuevas se inspeccionan en SVG/PNG, legibles y sin recortes. Acuerdo de
  fuente/diagrama y 385 referencias/anclas locales verificados.
- Typecheck, focal API del runner (2) y React notification watch (3) pasan; Prisma
  validate/migration diff y builds pasan. `npm test` pasa una vez al cierre
  (9 CLI HTTP local, 87 API, 140 React), junto a lint/convenciones. Formato y
  `git diff --check` pasan. `$code-review` contra `e24d316` con dos agentes
  independientes: Standards 0 hallazgos/0 smells; Spec 0 hallazgos, sin requisitos
  parciales, afirmaciones incorrectas ni scope creep. Se conserva el aviso
  conocido de bundle >500 kB.
- Sin runtime/schema, tests nuevos que reflejen la implementación, servicios,
  credenciales, escrituras/consultas públicas, simulacros, gasto o despliegue.
  HTTP/PostgreSQL de aplicación, estado/replay de migraciones, entorno/OIDC y QA
  viva no aplican a esta entrega documental. Tests/enlaces PostgreSQL/HTTP y
  aceptación pública son evidencia histórica; no un pase nuevo ni simulacro de
  caída/reinicio. #22 es el siguiente corte; la aceptación integrada de Fase 6 y
  la práctica privada siguen separadas y pendientes.

## Caso DemoAccount y permisos — #20 (2026-10-14)

- El propietario autoriza `$implement #20`, “Explain DemoAccount sessions and
  server permissions”, desde `221e77e` en `master`. Se entrega el
  [caso independiente en inglés](./flagship/ACCESS_CASE.md), con navegación desde
  entrada, arquitectura, datos, índice de ADRs, planning y roadmap. Distingue
  User, DemoAccount, visitante, CrewMember y MaintenanceAssignee; Activity atribuye
  hechos a una cuenta compartida, no a una persona o sesión individual.
- Sigue Auth0/PKCE y credenciales demo hasta verificación criptográfica, lookup de
  User activo y rol actual, permisos obligatorios, presupuesto, DTO y reglas del
  caso operativo. Una secuencia muestra emisión y escritura crítica con cambio +
  AuditEvent en transacción. Frontend/storage son ayudas; el servidor decide en
  cada petición protegida. El adaptador local permanece excluido de producción.
- Explica una hora fija, reload, expiración, logout/cambio explícito de rol,
  conflicto OIDC/demo, desactivación, credenciales inválidas, cuenta inactiva y
  administración denegada. Logout no revoca un token copiado; reinicio con la misma
  clave no extiende ni revoca su vigencia. La política `access:manage` se prueba
  en un controller aislado de tests, no como administración desplegada.
- Presupuestos de emisión y escrituras cuentan intentos en memoria por proceso.
  Fallos autorizados/no-op consumen el de escrituras; rechazo de autenticación o
  permisos y lecturas no. Nuevos tokens/logout no lo reinician; ventana vencida o
  recreación del proceso sí. No se prometen cuotas distribuidas/persistentes.
  El trigger de notificaciones consume intento, pero no crea por sí mismo un
  AuditEvent operativo: presupuesto no equivale a volumen de Activity.
- Conserva ADR-0003/0004/0008 y distingue su historia del estado público aceptado.
  Lecturas dirigidas enlazan contratos, guards, almacenamiento y evidencia HTTP,
  PostgreSQL y React existente. Referencias primarias Auth0 consultadas hoy.
  JWKS cacheado y verificación demo independiente son condiciones técnicas, no
  una garantía de disponibilidad del navegador ante caída del proveedor.
- Se renderizan once Mermaid con Mermaid 11.12.0/Chrome headless; la nueva
  secuencia se inspecciona en SVG/PNG, legible y sin recortes. Referencias/anclas
  locales (313) y acuerdo fuente/diagrama verificados.
- Gates locales: typecheck y test focal demo React (10 casos) pasan; lint,
  convenciones, Prisma validate/migration diff y builds pasan. `npm test` pasa
  (9 CLI HTTP local, 87 API, 140 React). Aviso conocido de bundle >500 kB conservado.
  Formato y `git diff --check` pasan. `$code-review` contra `221e77e` con dos
  agentes independientes: Standards 0 hallazgos/0 smells; Spec detecta una
  precisión menor sobre reload/storage y se corrige contra `readDemoSession`:
  JSON inválido se ignora sin borrar; registros parseados inválidos/vencidos sí
  siguen limpieza. Spec verifica la corrección; 0 requisitos parciales,
  hallazgos restantes o scope creep. Se revalidan formato y referencias.
- Sin runtime/schema, credenciales, servicios, despliegues ni consultas/escrituras
  públicas. HTTP/PostgreSQL de aplicación, estado/replay de migraciones,
  entorno/OIDC, QA viva y simulacros no aplican a este cambio documental; su
  evidencia enlazada es histórica, no un pase nuevo. #21 es el siguiente corte;
  #21–#22 y aceptación/cierre integrado de Fase 6 siguen pendientes.

## Caso CrewAssignment — #19 (2026-10-14)

- El propietario autoriza `$implement #19`, “Explain CrewAssignment periods,
  coverage and cancellation”, desde `9a83171` en `master`. Se entrega el
  [caso independiente en inglés](./flagship/CREW_CASE.md) y se enlaza desde la
  entrada, arquitectura, datos, índice de ADRs, planning y roadmap.
- Dos secuencias explican creación concurrente entre vessels y cancelación/reuso:
  permisos, fechas inclusivas, transacción ReadCommitted explícita, lock común de
  CrewMember, consulta global no cancelada, cambio + AuditEvent y respuesta.
  La carrera cancel/create admite creación antes/después de la liberación; no se
  impone un ganador ni se reintenta automáticamente. Cancelación repetida con
  igual motivo conserva primer actor/fecha/motivo y un solo evento; otro motivo
  produce conflicto. Historial conserva fechas originales y estado derivado UTC.
- Se distingue protocolo de aplicación de PK/FKs/checks/índices: no hay exclusion
  constraint para solapamientos; SQL que omita el protocolo queda fuera de su
  garantía. Tampoco se promete serialización del estado Fleet, identidad de cada
  visitante, esperas acotadas, fairness, capacidad o presencia real a bordo.
- Cobertura une intervalos y renovaciones para todo el periodo, no solo vigencia
  de hoy o primera página. Composition selecciona un día y evalúa cada plan entero
  con evidencia registrada actualmente; cancelar lo retira de todas las fechas de
  composición sin eliminarlo del historial. La página/count usa RepeatableRead,
  pero evidencia de cualificaciones se lee aparte: no se atribuye snapshot global.
- Recuperación describe la UI real: conflicto conserva campos/perfil; validación y
  confirmación son explícitas; preview advisory pendiente/fallido no bloquea plan;
  éxito confirmado se distingue del fallo posterior de lectura. Crew no incorpora
  el gate de revisión de Maintenance ni una key exactly-once para creación.
- [ADR-0010](./flagship/architecture/decisions/0010-crew-profile-lock-and-period-release.md)
  registra retrospectivamente el protocolo existente y alternativas/consecuencias
  sin inventar razones históricas de #1 ni cambiar decisiones/garantías previas.
  No añade constraints, extensiones, migraciones, infraestructura o guía privada.
- Se renderizan diez Mermaid con Mermaid 11.12.0 y Chrome headless; las dos nuevas
  secuencias se inspeccionan en SVG/PNG, legibles. El parser detecta `Create` como
  identificador reservado; reproducción mínima confirma la causa y se cambia
  solo el identificador por `Reserve`, seguido de render exitoso. Se verifican
  268 referencias/anclas locales, acuerdo fuente/diagrama y consistencia canónica.
- Gates locales: typecheck; test focal de asignaciones (10 casos); `npm test` una
  vez al cierre (9 CLI HTTP local, 87 API, 140 React); lint, convenciones, Prisma
  validate/migration diff y builds pasan. Aviso conocido de bundle >500 kB
  conservado. Formato y `git diff --check` pasan. `$code-review` contra `9a83171`
  con dos agentes independientes: Standards 0 hallazgos/0 smells; Spec 0 hallazgos,
  sin requisitos parciales, afirmaciones incorrectas ni scope creep. Se verifica
  también la atribución de los requisitos originales de #1 en ADR-0010.
- Las referencias PostgreSQL de solapamiento, límites, cancelación, cobertura,
  composición y rollback son evidencia histórica; no se reejecutan como pase nuevo.
  Sin cambios runtime/schema, escritura/consulta pública, QA viva, migraciones
  aplicadas, simulacros, gasto o despliegue. HTTP/PostgreSQL de aplicación,
  estado/replay de migraciones y entorno/OIDC no aplican a este cambio documental.
  #20 es el siguiente recomendado; #20–#22 y cierre/aceptación de Fase 6 pendientes.

## Caso MaintenanceOrder — #18 (2026-10-14)

- El propietario autoriza `$implement #18`, “Explain MaintenanceOrder concurrency
  and lifecycle”, sobre baseline `63fe9a8` en `master`. Se entrega el
  [caso independiente en inglés](./flagship/MAINTENANCE_CASE.md) y se enlaza desde
  la entrada, arquitectura, datos, planning y roadmap. No cambia runtime/schema.
- Explica dos editores desde formulario, transporte, identidad/usuario activo,
  permisos y cuota demo hasta DTOs, Vessel, transacción, lock scoped, comprobación
  de revisión, actualización condicionada, AuditEvent y respuesta. La revisión
  obsoleta conserva borrador y exige lectura/revisión/guardado explícito; no merge
  ni reenvío automático. Distingue timeout incierto de éxito con refresh fallido.
- Grafo lifecycle, finales, motivos, elegibilidad en sus puntos reales de lookup,
  fechas/revisiones, no-op vigente/stale, límites SQL, historial y atribución
  compartida tienen lecturas dirigidas al código y evidencia existente de carreras
  edit/edit, edit/transition, transition/transition, rollback y recuperación React.
  No presenta esas pruebas PostgreSQL históricas como nuevas ejecuciones.
- [ADR-0009](./flagship/architecture/decisions/0009-maintenance-revisions-and-row-locks.md)
  documenta retrospectivamente el protocolo implementado. Distingue requisitos
  aceptados de #7, mecanismos observados y comparación actual de alternativas sin
  inventar decisiones/motivos originales ni modificar los ocho ADRs anteriores.
  Justifica conservar revisión + lock para coherencia entre cambios/no-op/lifecycle;
  no lo describe exclusivamente optimista, sin locks ni como garantía de escala.
- Dos Mermaid nuevos (secuencia y estados); se renderiza el paquete de ocho con
  Mermaid 11.12.0/Chrome headless y se inspeccionan los dos SVG/PNG nuevos. El primer
  render detecta separadores `;` en mensajes; reproducción mínima confirma causa,
  se corrigen separadores y una nota larga, y el render final es legible. Se
  verifican 222 enlaces/anclas locales, acuerdos de fuente/diagramas y formato.
- Referencias conceptuales primarias: PostgreSQL 17 sobre locks/aislamiento,
  consultadas 2026-10-14. El caso no presume configuración efectiva de Neon ni
  aislamiento explícito que el editor no establece, ni espera máxima/fairness.
- Gates locales: typecheck y test focal del formulario (7 casos); `npm test` una
  vez al cierre (9 CLI local, 87 API, 140 React). Prisma validate/migration diff y
  builds pasan; aviso previo de bundle >500 kB conservado. Formato, lint,
  convenciones y `git diff --check` pasan. `$code-review` contra `63fe9a8` con
  dos agentes independientes: Standards 0 hallazgos/0 smells; Spec 0 hallazgos,
  sin requisitos parciales, afirmaciones incorrectas ni scope creep.
- Sin nuevas pruebas de texto/implementación, lectura/escritura pública, llamadas
  a PostgreSQL público, QA UI viva, migration-status/replay ni simulacros de fallo.
  HTTP/PostgreSQL de aplicación y entorno/OIDC no se repiten por documentación;
  no se atribuyen como pases nuevos. No se crean servicios, gastos o guía privada.
  #19 es el siguiente recomendado; #19–#22 y cierre/aceptación de Fase 6 pendientes.

## Mapa actual del sistema y datos — #17 (2026-10-14)

- El propietario autoriza `$implement #17`. Se contrastan esquema, doce
  migraciones SQL, composición Nest/React, autenticación, permisos, contratos,
  consultas y ocho ADRs contra el baseline `748310a`, sin consultar la base pública.
- [Entrada breve en inglés](./flagship/README.md),
  [arquitectura actual](./flagship/ARCHITECTURE.md),
  [datos/invariantes](./flagship/DOMAIN_MODEL.md) e
  [índice de decisiones](./flagship/architecture/decisions/README.md) entregan el
  corte. Se corrigen árboles aspiracionales, módulos omitidos, publicación demo
  desactualizada e índices aplicados antes descritos como candidatos.
- Seis Mermaid versionados: contexto, despliegue, módulos y tres vistas FK.
  Render local con Mermaid 11.12.0 y Chrome headless, con SVG/PNG inspeccionados;
  sin etiquetas cortadas. Las relaciones corresponden a Prisma/SQL; Audit solo
  tiene FK al actor, no a recursos polimórficos. Se distinguen estructuras SQL,
  reglas de aplicación y candidatos sin atribuir planes EXPLAIN o capacidad.
- Auth0 y DemoAccounts, permisos de servidor, identidad compartida, expiración,
  ausencia de revocación por logout, cuotas de proceso y adjuntos históricos
  quedan explícitos. Maintenance combina revisión/lock/update condicional; Crew
  serializa por perfil sin exclusion constraint. Reconciliación no promete
  recuperación automática de runs tras reinicio. Se conserva historia ADR sin
  nuevas decisiones ni justificaciones retrospectivas inventadas.
- Vercel/Render/Neon reflejan la evidencia previa; el Blueprint pago es histórico.
  No se comprueban dashboards, región/hardware, configuración efectiva del health
  check, reposo de proveedores o SHA desplegado de Render. Liveness/readiness y
  medición #15 conservan sus límites; no se repite medición ni QA pública.
- Verificación local: 179 enlaces/anclas del paquete, acuerdo fuente/diagramas,
  inventario completo (14 PK, 24 FK representadas, 11 índices únicos y 15
  ordinarios), formato y `git diff --check`.
  Typecheck, lint, convenciones, Prisma validate/migration diff y builds pasan.
  `npm test` pasa: 9 CLI sobre HTTP local, 87 API y 140 React. No se crean pruebas
  que repliquen el texto; la frontera acordada sigue siendo el paquete documental.
- No se repiten HTTP/PostgreSQL de aplicación, estado vivo/replay de migraciones,
  entorno/OIDC ni QA responsive de producto porque no cambia runtime/config/schema.
  Sus referencias son evidencia histórica, no nuevos pases. El build conserva el
  aviso conocido de bundle >500 kB; no se modifica para este corte documental.
- Revisión `$code-review` con dos agentes independientes contra `748310a`:
  Standards detecta una ambigüedad del probe Render (política frente a configuración
  comprobada). Se corrige etiqueta, arista discontinua y leyenda; se renderiza de
  nuevo y se reinspecciona. Revisión final Standards: 0 pendientes/0 smells;
  Spec: 0 pendientes, sin requisitos parciales ni scope creep. No se repiten gates
  de runtime por esta corrección documental.
- #18 es el siguiente corte recomendado; #18–#22 y la aceptación del paquete
  integrado siguen pendientes. No se cierra #16 ni Fase 6 ni se publica despliegue.

## Tickets públicos de Fase 6 aprobados y publicados con `$to-tickets`

- El propietario aprueba el desglose revisado de seis cortes públicos y una tarea
  privada. Se crean [#17](https://github.com/EPraz/keelwatch/issues/17) (mapa/datos),
  [#18](https://github.com/EPraz/keelwatch/issues/18) (Maintenance),
  [#19](https://github.com/EPraz/keelwatch/issues/19) (Crew),
  [#20](https://github.com/EPraz/keelwatch/issues/20) (Access),
  [#21](https://github.com/EPraz/keelwatch/issues/21) (auditoría/reconciliación) y
  [#22](https://github.com/EPraz/keelwatch/issues/22) (evolución/verificación).
- Se verifican seis relaciones nativas de sub-issue con #16 y cinco dependencias
  nativas: #22 bloqueado por #17–#21. Los cinco primeros carecen de bloqueadores;
  todos están abiertos con `ready-for-agent` y sus cuerpos coinciden con los
  preparados. El cuerpo, título y estado del padre no cambian al publicar los hijos.
- La tarea de práctica se mantiene local en `.scratch/phase-6-interview/`, ignorada
  y sin archivos tracked, ahora bloqueada por #22. No se publican respuestas,
  guiones personales ni un issue para esa tarea; la guía final todavía no existe.
- Plan y roadmap enlazan los tickets reales. Verificación documental: formato y
  `git diff --check`, además de cuerpos, etiquetas y relaciones remotas. No cambia
  runtime, datos o infraestructura, ni se repiten sus suites como nuevos pases.
- El siguiente corte recomendado es #17. Su implementación espera una orden del
  propietario; no se cierra #16 ni se declara terminada Fase 6 con este desglose.

## Visibilidad de Fase 6 corregida con autorización del propietario

- El propietario acepta separar evidencia técnica pública y preparación personal
  privada, y autoriza corregir [#16](https://github.com/EPraz/keelwatch/issues/16).
  La spec conserva arquitectura, datos/invariantes, ADRs, evolución y los cinco
  casos técnicos; excluye preguntas/respuestas personales, guiones y notas de
  práctica de Git y de GitHub Issues. No cambia comportamiento ni garantías.
- Se verifica el cuerpo actualizado y se conservan título, estado abierto y
  etiqueta `ready-for-agent`. Plan y roadmap reflejan la decisión de visibilidad.
- Se preparan seis tickets públicos y una tarea local privada en la carpeta
  ignorada `.scratch/phase-6-interview/`. La tarea privada usa el paquete público
  terminado, pero no condiciona su aceptación. No contiene todavía la guía final.
- Los tickets hijos todavía no se publican: se presenta al propietario el
  desglose revisado, con los cinco primeros independientes y el sexto bloqueado
  por ellos, para aprobar tamaño y dependencias según `$to-tickets`.
- Verificación aplicable: formato Markdown, `git diff --check`, coincidencia de
  la spec remota y exclusión Git de la tarea privada. No se repiten suites de
  runtime para este cambio documental ni se publica un nuevo despliegue.

## Especificación de Fase 6 publicada con `$to-spec`

- Se sintetiza el alcance confirmado, sin nueva entrevista, en
  [#16 — Architecture and System Design evidence](https://github.com/EPraz/keelwatch/issues/16).
  Issue creado y verificado en GitHub con etiqueta `ready-for-agent`, siete secciones
  del template y 48 historias. El cuerpo publicado coincide con el texto preparado.
- Conserva los cinco bloques, casos Maintenance/Crew, Mermaid, historial de ADRs,
  dos ejes de evolución y la guía de cinco casos con razonamiento, repreguntas y
  lecturas dirigidas. No añade runtime, infraestructura, ensayos públicos de carga
  ni un programa general de entrevistas.
- Frontera principal de verificación: paquete documental visible al reviewer,
  diagramas renderizados y afirmaciones enlazadas a código/pruebas existentes.
  Reutiliza la confirmación de esos criterios en la entrevista; no introduce
  una frontera ejecutable nueva ni vuelve a solicitar aprobación.
- El siguiente paso es desglosar esta especificación en tickets; no se crean
  cortes de implementación como parte de `$to-spec`. Actualización documental,
  con formato y `git diff --check`; no modifica código ni repite pruebas de runtime.

## Alcance de Fase 6 confirmado y preparación de entrevista aclarada

- El propietario confirma el borrador final de Fase 6. Se cierra la entrevista
  `$grill-with-docs` con sus ocho decisiones, sin comenzar todavía los entregables.
- Pregunta de dónde obtendrá las decisiones y conocimientos para la entrevista.
  Fase 6 preparará la guía con explicación, alternativas/consecuencias, límites,
  conceptos y lecturas dirigidas del código/pruebas, apoyada en ADRs, decisiones
  aceptadas, migraciones y mediciones. No se inventan justificaciones históricas;
  se añadirán referencias oficiales para ampliar conceptos cuando corresponda.
- La práctica de explicación y revisión de los fragmentos señalados pertenece
  al aprendizaje del propietario. DSA y entrevistas conductuales continúan como
  preparación paralela; Fase 7 empaqueta las narrativas del portfolio.
- [Plan confirmado](./flagship/PHASE_6_PLANNING.md), listo para especificación y
  tickets. Actualización documental local; no cambia el runtime ni añade QA pública.

## Publicación autorizada de Fase 5 e inicio de entrevista de Fase 6

- El propietario autoriza publicar Fase 5 y entrar en `$grill-with-docs` para
  Fase 6. Se publican los cuatro commits pendientes, hasta `97bcbcb`, en
  `origin/master`; el SHA remoto coincide con el local. No se hace force push.
- [CI 38195645157](https://github.com/EPraz/keelwatch/actions/runs/38195645157)
  de `97bcbcb` pasa. Incluye nueve pruebas del CLI, las suites API/React/HTTP,
  PostgreSQL efímero, formato, lint, tipos, entorno, convenciones, Prisma, builds
  y audit. La medición pública no se ejecuta en CI.
- Vercel registra producción exitosa para ese SHA (deployment GitHub `7005150429`).
  Smoke público a `2026-10-12T02:26:33.523Z`: liveness/readiness `200`, PostgreSQL
  disponible, ambos roles demo, sesiones `201`, perfiles y Fleet `200` con seis
  registros. Escritura Fleet denegada a Auditor `403`, lectura sin sesión `401`;
  la SPA responde `/app/crew` con `200`. No se modifican registros operacionales.
  No se afirma la revisión exacta desplegada de Render desde una respuesta health.
- La entrevista combina `grilling` y `domain-modeling`. El propietario acepta los
  cinco bloques de Fase 6 y Maintenance/Crew como casos centrales, con Access y
  Compliance de apoyo. Confirma Mermaid, conservación de ADRs, crecimiento de datos
  y concurrencia por separado (1/10/100 solicitudes simultáneas), cinco casos de
  entrevista y criterios verificables. [Borrador revisable](./flagship/PHASE_6_PLANNING.md).
  Ocho decisiones respondidas; queda la confirmación conjunta final requerida por
  la skill. No se empieza la implementación de los entregables antes de ese cierre.

## Fase 5 aceptada por el propietario (2026-10-11)

- Tras recibir la entrega de #15 en `2f8bca8`, el propietario confirma «listo».
  Se registra la aceptación de la medición y el cierre del alcance de Fase 5,
  sumados a su aceptación previa de #12/#13/#14 en la nube. Las limitaciones
  de muestreo, atribución de cold start y detalle de QA manual permanecen explícitas.
- La implementación y evidencia del seed y #15 están guardadas en commits locales
  de `master`, todavía sin push. No se atribuye publicación nueva, CI remoto de
  esos commits ni cierre de tickets GitHub. La medición sí se ejecutó contra la API
  pública existente; no requiere otro despliegue para producir ese resultado.
- Esta actualización solo registra aceptación: pasan formato y `git diff --check`.
  No cambia código ni repite las 308 pruebas y los demás gates aprobados de #15.
- Siguiente fase: evidencia de arquitectura y System Design. Su planificación e
  implementación esperan la orden del propietario; no se inicia Fase 6 aquí.

## #15 — medición pública acotada de lecturas (2026-10-11 local / 2026-10-12 UTC)

- El propietario responde «listo, `$implement #15`» tras pedirle la confirmación
  pública de #12/#13/#14. Se registra su aceptación de esos recorridos y autorización
  de #15; no se inventan hora, navegador, revisión exacta o referencias de su QA.
  Los tickets previos todavía están abiertos en GitHub; la orden explícita del
  propietario autoriza continuar. No se publican comentarios ni cierres de issues.
- Ticket: [Measure bounded public demo read performance](https://github.com/EPraz/keelwatch/issues/15).
  Frontera de pruebas nueva confirmada por el propietario: comando completo frente
  a un servidor HTTP local con respuestas sintéticas. TDD recorre emisión real de
  esa frontera, lecturas protegidas, errores HTTP, rechazo de sesión, deadline total,
  cuerpo incompleto, JSON inválido, fallo de red, conteos malformados y opciones
  inseguras; comprueba límites, correlación y ausencia de credenciales en la salida.
- `npm run measure:demo` ejecuta un comando manual, sin cargar `.env` ni aceptar
  tokens externos. Emite una sesión temporal del rol elegido, valida su perfil y
  realiza solo lecturas operativas. El único POST solicita esa sesión. No se añade
  a CI, deploy o startup; los tests del CLI sí forman parte de `npm test` y son locales.
- Presupuesto documentado antes de medir: concurrencia 1, máximo 30 intentos,
  180 segundos totales, 60 segundos por solicitud, seis pasadas de cuatro lecturas,
  250 ms entre lecturas y cero reintentos. Los abortos/fallos conservan muestras
  parciales y conteos no intentados; el comando devuelve salida no exitosa si falla
  o queda incompleto. No permite ampliar los máximos ni seguir redirects.
- Ejecución pública a `2026-10-12T02:02:05.010Z`: Demo Auditor desde Windows x64,
  Node v24.13.0. Completa 30/30 intentos en 78.51373 segundos, sin errores y con
  correlation echo en todos. Fleet contiene 6 registros, Crew 5; Aurora muestra
  2 certificados, 2 entradas de composición y 3 órdenes. Baseline del seed: 33
  registros operativos; no se atribuye inventario completo ni tamaño físico de DB.
- Medianas de las cinco muestras posteriores por endpoint: Fleet 506.29 ms,
  Compliance 618.14 ms, composición 730.02 ms y Maintenance 655.73 ms. p95/máximos
  respectivos: 582.82, 636.21, 1349.50 y 1096.22 ms. La muestra inicial de liveness
  tarda 52.42232 segundos y readiness luego 1060.90 ms. Ese handler de liveness no
  consulta DB: un despertar de hosting es una hipótesis compatible, no una causa
  confirmada ni evidencia de reposo de Neon. No se agrega una optimización sin causa
  aislada. Cinco muestras por endpoint no establecen colas de latencia o escalabilidad.
- [Método y resultados](./flagship/DEMO_PERFORMANCE.md) y
  [artefacto público sanitizado](./measurements/2026-10-12-public-read.json)
  conservan presupuesto, entorno, dataset, tiempos de todas las solicitudes, errores,
  fases y límites. Se reutilizan health checks y correlación existentes; no se añaden
  dashboards, tracing, alertas, infraestructura ni consultas periódicas.
- Gates: nueve pruebas CLI, 87 API, 140 React y 72 HTTP; lint, tipos de ambos
  workspaces, entorno, convenciones, Prisma validate/migration check, builds API/web
  y audit sin vulnerabilidades. No hay cambios de API, UI, persistencia, schema o
  migraciones; no se repite PostgreSQL ni QA visual para este tooling. La evidencia
  PostgreSQL previa de 206 pruebas permanece registrada en el incremento del seed.
  Persiste el aviso previo de bundle web >500 kB.
- Revisión paralela contra la base aprobada `c5f689c`, centrada en el delta desde
  `be52017`: Standards sin violaciones ni smells accionables; Spec sin errores de
  implementación ni scope creep. Su pendiente de gates y registro durable se resuelve
  con esta evidencia y los checks finales. Cambios para #15 preparados en la rama
  actual; publicación y Fase 6 no forman parte de la orden de implementación.

## Dataset operacional explícito para visitantes (2026-10-11)

- El propietario solicita escenarios visibles de Fleet, Compliance, Crew y
  Maintenance. Se añade `npm run prisma:seed:demo`; el seed base conserva su
  propósito de acceso y catálogo. No se inicia #15 ni se modifica la aceptación
  pública pendiente de #12/#13/#14.
- Primera carga: 33 registros sintéticos (5 embarcaciones, 4 certificados,
  5 perfiles, 7 cualificaciones, 6 planes, 6 órdenes) y su auditoría de Demo
  Manager. Incluye los cuatro estados de compliance, cualificaciones de distintas
  vigencias, composición con cobertura completa/aviso/incompleta, planes actuales,
  futuros, terminados y cancelados y los seis estados de mantenimiento.
- Una transacción y lock del seed protegen la carga; Crew toma además el lock
  por perfil antes de comprobar solapamientos. IDs estables preservan modificaciones,
  archivos, cancelaciones, revisiones e historial en repeticiones. Las fechas se
  anclan al día UTC inicial, sin rejuvenecer datos ni resets automáticos. No se
  añaden migraciones, jobs, adjuntos, endpoints ni carga durante deploy/arranque.
- [Guía del dataset](./flagship/DEMO_DATASET.md), README y modelo conceptual
  documentan comando, prerrequisitos, escenarios, conservación y verificación.
  Overview y Compliance derivan sus lecturas; la watch utiliza el botón existente
  de ejecución de Manager y no recibe runs inventados del seed.
- Pasan 87 pruebas API, 140 React, 72 HTTP y 206 PostgreSQL. Las tres pruebas
  nuevas usan CLI real y HTTP en schemas locales UUID aislados, comprueban rollback
  por conflicto de referencia, los escenarios iniciales, rechazo de escritura de
  Auditor y dos repeticiones tras cambios mediante los endpoints existentes.
  Conteos y hashes de las 14 tablas locales retenidas coinciden antes/después.
- Pasan formato, lint, tipos, entorno, convenciones, Prisma validate/migration
  check y builds API/web; audit informa cero vulnerabilidades. Persiste el aviso
  previo de bundle web >500 kB.
- Revisión paralela sobre la base aprobada `c5f689c` más el delta del seed:
  Standards sin violaciones documentadas ni smells accionables; Spec sin errores
  de implementación ni scope creep. Se registra un requisito externo parcial:
  cargar los escenarios en Neon y comprobarlos públicamente.
- Implementación guardada en el commit local `15eae53`, todavía sin push. Durante
  su preparación la conexión del equipo apuntaba a PostgreSQL local; Codex no
  ejecutó el seed sobre los registros retenidos ni sobre Neon.
- El propietario confirma haber ejecutado el comando en Neon. Verificación HTTP
  pública iniciada a `2026-10-12T01:44:46.883Z` (2026-10-11 en Colombia): ambos
  roles consultan las cinco embarcaciones del dataset, los cuatro estados de
  compliance, siete cualificaciones con cuatro vigencias, seis planes con cuatro
  estados y seis órdenes con todos los estados e historial de creación. La
  composición muestra `COVERED`, `WARNING` e `INCOMPLETE`. No se alteran registros
  operacionales; únicamente se emiten sesiones demo y se realizan lecturas.
  Resultado ignorado en `.scratch/neon-release/dataset-results.json`.
- La carga y lectura públicas quedan comprobadas por HTTP. La presentación visual
  y aceptación de los recorridos #12/#13/#14 por el propietario continúan pendientes;
  no se inicia #15 ni se publica otro despliegue para esta carga de datos.

## Neon sin consultas de health periódicas y despliegue autorizado (2026-10-11)

- El propietario comunica que Neon ya funciona con la API en la nube, descarta
  transferir los datos desechables de Supabase y anuncia que él desactivará ese
  proyecto. Declara #14 listo localmente y autoriza desplegar #12/#13/#14; su
  confirmación final pública precederá cualquier inicio de #15.
- `render.yaml` usa `/api/v1/health/live` en el chequeo automático. La ruta no
  consulta PostgreSQL; `/api/v1/health/ready` conserva la comprobación real para
  verificaciones explícitas. No se cambia el contrato HTTP ni se añade keep-alive,
  scheduler, caché o infraestructura. Liveness no certifica disponibilidad de DB.
- README/runbook/roadmap/registro QA reflejan Neon inicializado desde migraciones
  y seed, autorización de publicación y aceptación pública pendiente. El Blueprint
  pago original sigue siendo histórico; no se crea ninguna base Render ni coste.
- Pasan 87 pruebas API, 140 React y 72 HTTP, formato, lint, tipos, convenciones,
  Prisma validate/migration check y builds API/web. Persiste el aviso previo de bundle
  > 500 kB. No se escribe en la base pública para ejecutar estas suites; PostgreSQL
  > se verificará en el servicio efímero de CI, no contra el Neon ya usado por el propietario.
- HTTP local con PostgreSQL inaccesible: tres llamadas liveness devuelven `200`,
  readiness devuelve `500` con error seguro, y liveness sigue respondiendo después.
  Artefactos temporales ignorados en `.scratch/neon-release/`. La configuración
  es el único cambio funcional; los handlers de health ya tenían esta separación.
- El propietario indica que Render detectará el push del repositorio; se usará
  GitHub para activar los despliegues existentes. URLs públicos encontrados mediante
  el homepage del repositorio y su bundle: `https://keelwatch-chi.vercel.app` y
  `https://keelwatch-api.onrender.com`. No se imprime configuración secreta.
- Revisión paralela de `f9e66ab` contra `c5f689c`: Standards sin violaciones ni
  smells accionables; Spec sin hallazgos de implementación o scope creep. Conserva
  aceptación pública y configuración efectiva del health check como verificaciones pendientes.
- Publicado `b431dce` en `origin/master`, incluyendo #12/#13/#14 y el cambio
  `f9e66ab` de liveness. [CI 38181062559](https://github.com/EPraz/keelwatch/actions/runs/38181062559)
  pasa todos los gates: 87 API, 140 React, 72 HTTP, 203 PostgreSQL efímero, formato,
  lint, tipos, entorno, convenciones, Prisma, builds y audit sin vulnerabilidades.
- Vercel registra producción exitosa para `b431dce` (deployment GitHub
  `7002811662`); la URL estable sirve el bundle actualizado `index-JjewEeer.js`,
  con Demo Manager/Auditor y Crew registry alineado. `/sign-in` y `/app/crew`
  responden `200` mediante el fallback SPA.
- Smoke público Codex: 2026-10-11T22:38:49Z; API liveness/readiness `200`,
  readiness confirma PostgreSQL. Disponibilidad enumera ambos roles, cada sesión
  devuelve `201`, perfil y Fleet `200`; Manager conserva permisos de escritura y
  Auditor solo lectura. POST Fleet con Auditor y payload vacío devuelve `403`,
  lectura sin sesión `401`. Fleet contiene cero registros, coherente con el seed
  sin trasladar QA. No se crean/alteran registros operativos ni se imprimen tokens.
  Artefacto local ignorado `.scratch/neon-release/public-results.json`.
- Esta evidencia técnica pública no acepta los cuatro recorridos completos por
  el propietario. #12/#13/#14 y Fase 5 esperan su confirmación; no se inicia #15.
- Pendiente: confirmar el Health
  Check Path efectivo/sincronización del Blueprint. No hay sesión ni credencial de
  gestión Render/Vercel disponible para inspeccionarlo directamente; no se infiere
  que un cambio del YAML altere automáticamente un servicio configurado manualmente.

## Seguimiento visual de #14 en tablets y Crew profiles (2026-10-11)

- El propietario aporta cuatro capturas de móvil, iPad, Surface Pro y Crew profiles.
  Se registran como evidencia visual, sin asumir aceptación funcional o pública de #14.
- Se reproduce la sangría de 24–48 px del registro Crew y la compresión interna al
  aparecer el sidebar: a 1025 px los selects de Maintenance medían 114.53 px, menos
  de los 143.93/147.00 px necesarios para sus selecciones iniciales. Las comprobaciones
  anteriores de overflow de documento no detectaban ese recorte interno.
- Crew registry reutiliza la alineación sin marco. Compliance, Fleet identity y
  formularios compartidos se apilan por debajo de 1280 px; las acciones de los filtros
  pasan debajo de los dos campos. Escritorio conserva dos columnas/filtros en una fila.
- Chrome local: 40 vistas workspace/Crew en ambos temas a
  320/375/768/1024/1025/1080/1100/1180/1280/1440 y ocho vistas del formulario Fleet
  compartido a 768/1025/1280/1440. Pasan alineación, espaciado de 8 px, valores de
  14 px, anchura de selección, ausencia de overflow, axe y errores de ejecución.
  Se inspeccionan las capturas finales; respuestas externas sintéticas, sin probar
  el sitio público ni sustituir HTTP/PostgreSQL o QA manual de dispositivos reales.
- Pasan las 140 pruebas React, lint, tipos de ambos workspaces, convenciones y build
  web. Persiste el aviso previo de bundle >500 kB. Las suites API/HTTP/PostgreSQL,
  Prisma y build API del incremento original pasan según el registro inferior; no
  se repiten en este seguimiento de CSS sin cambios de backend, contrato o schema.
- [Revisión visual](../.design/public-demo-quality/DESIGN_REVIEW.md) y
  [guía QA](./flagship/DEMO_JOURNEY_QA.md) actualizadas. Capturas ignoradas en
  `.design/public-demo-quality/screenshots/`; herramientas temporales en `.scratch/`.
- Pasan formato global y `git diff --check`. Revisión final paralela de `fc1cf90`
  contra la base aprobada `c5f689c`: Standards sin violaciones ni smells accionables;
  Spec sin hallazgos de implementación local, scope creep o comportamiento incorrecto.
  Se conserva una brecha de aceptación externa: QA funcional del propietario y
  ejecución/registro de los cuatro recorridos públicos. #14 continúa abierto.

## Recorridos accesibles #14 implementados localmente (2026-10-11)

- Incremento: [Complete accessible public demo journeys](https://github.com/EPraz/keelwatch/issues/14).
  El propietario autoriza continuar localmente sobre #12/#13, comunica su QA local
  exitoso de ambos y confirma `c5f689c` como base fija de revisión. Conserva las
  fronteras aprobadas: HTTP real y comportamiento renderizado de React. El bloqueo
  público de #13 sigue abierto; esta continuación no cierra #14 ni Fase 5.
- Crew composition y Assignment plans conservan su presentación sin marco y quitan
  el padding horizontal para alinear títulos, filtros, resultados y formulario con
  los extremos de Compliance/Maintenance. Se preserva el padding de Maintenance.
  La regla compartida de párrafos deja de anular el margen de las etiquetas de
  sección: separación de 8 px antes de los títulos, sin sumar el gap del header de
  composición. Fleet identity usa 14 px para sus valores; el identificador conserva
  su fuente monoespaciada y la insignia mantiene su estilo.
- Tokens corrigen contraste de texto auxiliar, navegación y botones en ambos temas,
  y texto/error sobre superficies inversas; se conserva la paleta existente. El
  skeleton de Compliance usa el tamaño de su marcador real y cabe a 320 px. Los
  campos nativos de fecha mantienen el contorno compartido al navegar sus segmentos.
- Validación de Crew conserva mensajes locales y del backend junto al campo,
  incluidos selección, fechas y motivo de cancelación, al cerrar el Toast. El foco
  de errores no desplaza la página. Los fallos de lectura de Compliance, Crew y
  Maintenance usan el Toast compartido y, al cerrarlo, mantienen explicación y
  acciones de recuperación en la sección. Una lectura fallida tras guardar no
  repite la escritura ni elimina su confirmación.
- Regresiones renderizadas verifican esas recuperaciones y descripciones accesibles.
  Suites completas: 87 API, 140 React, 72 HTTP y 203 PostgreSQL pasan. Se reutilizan
  los recorridos demo existentes para permisos de ambos roles, certificados/estado,
  overlap de asignaciones, conflictos de revisión e historial de Maintenance.
  Conteos y hashes de las 14 tablas conservadas coinciden antes/después.
- Pasan formato, lint, tipos, plantilla de entorno (21 variables), OIDC local con
  valores redactados, convenciones, Prisma validate/migration check y builds API/web.
  Audit de dependencias: cero vulnerabilidades. Permanece el aviso previo de bundle
  web >500 kB; no se añade una optimización ajena al incremento.
- QA automatizado local en Chrome: 180 vistas de workspace, detalle Maintenance,
  cola Compliance, creación Fleet y login; ambos roles, dos temas y anchos
  320/375/768/1024/1440. Incluye carga, vacío, lectura fallida y denegación del
  workspace, movimiento reducido, medidas de alineación/espaciado/tamaño, sin
  overflow, errores de ejecución ni violaciones de axe en las vistas verificadas.
  Se revalidan además los seis estados del login (120 vistas) y diez vistas Fleet
  con cuota/reintento conservando borrador y scroll. Conflictos en Crew/Maintenance
  conservan scroll y borrador a 375/1440; Enter de ambos roles muestra foco de 2 px.
  Tab/Shift+Tab recorre 30 paradas por rol en workspace y Maintenance a 375 px,
  con foco visible. Se inspeccionan capturas de ambos temas en móvil/escritorio.
  Estos fixtures usan componentes reales y la API externa sintética; no sustituyen
  HTTP/PostgreSQL ni prueban el despliegue público o conformidad WCAG completa.
- [Guía y registro QA](./flagship/DEMO_JOURNEY_QA.md) distingue operador automatizado,
  referencias sintéticas, aceptación manual reportada de #12/#13 y ejecución pública
  pendiente de los cuatro recorridos. Artefactos locales ignorados en
  `.scratch/phase-5-journeys/` y `.scratch/phase-5-access/`.
- Revisión final paralela de `f320630` contra `c5f689c`: Standards sin hallazgos ni
  smells accionables; Spec sin hallazgos de implementación local, scope creep o
  comportamiento incorrecto. Spec registra una brecha de aceptación externa:
  ejecutar/registrar los cuatro recorridos públicos y el QA manual del propietario.
  El documento QA mantiene ese pendiente explícito; no se declara cerrado #14.
- Pendiente: QA manual del propietario sobre #14 y aceptación pública cuando se
  autorice publicación/activación. No se
  hace push ni deploy, se modifica `.env`, se cierran issues, se añaden servicios,
  coste, schema, migraciones o resets. #15 permanece separado.

## Demo Manager #13 implementado localmente sobre #12 (2026-10-11)

- Incremento: [Public Demo Manager writes with shared audit and usage limits](https://github.com/EPraz/keelwatch/issues/13).
  El propietario aprueba continuar localmente sobre `1b626ac`, también base de
  revisión, sin publicar/activar previamente #12. Su bloqueo de GitHub permanece
  abierto; esta excepción local no cierra tickets ni Fase 5. #14 y #15 siguen pendientes.
- La API emite sesiones de una hora para la cuenta fija `demo:manager`, separada
  de `demo:auditor` y de OIDC. Ambos perfiles requieren usuario activo y exactamente
  su rol fijo en cada solicitud. Se rechazan selecciones arbitrarias, privilegios
  añadidos, credenciales alteradas/vencidas y sesiones tras deshabilitar el demo.
  Ninguna cuenta demo administra usuarios o roles; Auth0 permanece disponible.
- Seed opcional repetible para ambas cuentas, sin reset de datos ni migraciones
  nuevas. Manager usa los handlers y transacciones existentes de Fleet, certificados,
  Crew/qualifications, asignaciones, Maintenance y notification jobs. Activity
  muestra `Demo Manager`; las escrituras persisten y un Auditor posterior las lee.
- Cuota compartida: `DEMO_WRITE_LIMIT=60` intentos operativos por ventana fija de
  `DEMO_WRITE_WINDOW_SECONDS=3600`, global por proceso API. Tras autenticación y
  permisos, consume antes de validación/reglas, incluidos `400` y `409`. Lecturas,
  usuarios no autorizados y cuentas OIDC no consumen este presupuesto. Login/logout
  y credenciales nuevas no lo reinician; vencer la ventana o reiniciar el proceso sí.
  No hay garantía distribuida/durable ni servicio adicional. Emisión conserva 30/60.
  Un `429` incluye `Retry-After` y mensaje seguro, sin cambio operativo ni evento
  exitoso. Los dos límites reutilizan un contador acotado, sin mapas por visitante.
- Login añade Manager junto a Auditor mediante los componentes, tokens y estilos
  existentes. Reintento conserva el rol elegido. Logout/expiración retiran la sesión
  y remontan el contenido; no queda perfil, permiso ni formulario Manager al entrar
  como Auditor. No hay renovación silenciosa ni cambio de rol sin cerrar sesión.
- Pruebas acordadas: HTTP real y PostgreSQL aislado con JWT emitidos por el servidor,
  sin sustituir guards ni actores privilegiados. Cubren estado/rol de ambas cuentas,
  concurrencia de intentos, quota común entre tokens, recuperación de ventana,
  lecturas disponibles y escritura OIDC real independiente. Recorridos de escritura
  comprueban edición/archivo de certificados, creación/cancelación de asignaciones,
  overlap, revisión obsoleta/estado final de Maintenance y Activity sin eventos extra
  de operaciones rechazadas. React usa login/provider/shell/Fleet/formulario reales
  con la API externa como frontera para recarga, expiración, limpieza de rol y retry
  tras `429`, conservando valores y la misma credencial.
- Suites completas pasan: 87 API, 139 React, 72 HTTP y 203 PostgreSQL. También tipos,
  formato, plantilla de entorno (21 variables), OIDC local con valores redactados,
  Prisma validate/migration check, lint, convenciones y builds de producción. Audit
  de dependencias: cero vulnerabilidades. El aviso previo de bundle >500 kB permanece.
  Conteos y hashes de las 14 tablas existentes coinciden antes/después de las suites.
- QA local con Chrome: 120 vistas del login (ambos roles, seis estados, dos temas,
  320/375/768/1024/1440 px), teclado con Enter y foco de 2 px, movimiento reducido,
  sin overflow, errores de consola ni violaciones de axe en el login. Diez vistas del formulario con cuota conservan
  valores/scroll y permiten reintentar. Se inspeccionan capturas móvil/escritorio.
  Los contrastes existentes de navegación, botón primario, ayudas de campos y número
  decorativo del formulario se registran para #14; las hojas CSS coinciden con
  `1b626ac`, y no se declara accesibilidad completa de los cuatro recorridos.
  Artefactos sintéticos ignorados en `.scratch/phase-5-access/`; QA local no sustituye
  aceptación del sitio público.
- Revisión paralela de `8eb5fca` contra `1b626ac`: Spec sin hallazgos locales;
  Standards sin incumplimientos y con una sugerencia de nombre en el fixture de rol
  adicional. `50f7a70` cambia las tres referencias de `manager` a `additionalRole`,
  sin modificar comportamiento, y pasa formato. Ambos revisores verifican ese
  commit y confirman cero hallazgos pendientes en Standards y Spec. La aceptación
  pública continúa fuera de este cierre local; no se cierra #13 ni Fase 5.
- Pendiente externo por el alcance aprobado: publicar CI, desplegar/activar ambos
  roles y verificar Fleet público (escritura Manager, Activity, logout/Auditor y recarga).
  No se hace push ni deploy, se modifica `.env`, se crean secretos de nube o se añade
  coste, backup periódico, exportación/restauración, reset o aislamiento por visitante.

## Demo Auditor #12 implementado y validado localmente (2026-10-11)

- Incremento: [Public Demo Auditor access with bounded sessions](https://github.com/EPraz/keelwatch/issues/12),
  primer ticket de Fase 5. El propietario confirma `c66025d` como base de revisión.
  Se conservan la spec #11 y los cuatro tickets aprobados; #13–#15 no se implementan
  en este incremento ni se declara cerrada Fase 5.
- `GET /api/v1/access/demo` descubre Auditor cuando la configuración lo habilita;
  `POST /api/v1/access/demo/sessions` solo acepta el rol Auditor. Emite una sesión
  de una hora para `demo:auditor`, distinta de las identidades Auth0. Firma HS256,
  tipo/prefijo, issuer y audience propios; no transporta privilegios elegibles.
  La API vuelve a consultar usuario activo y rol fijo antes de resolver permisos.
  Los tokens demo no caen al verificador OIDC ni los sujetos demo se aceptan por OIDC.
- El seed opcional es repetible y no resetea registros operativos. No cambian
  esquema, migraciones ni dependencias. Producción sigue exigiendo OIDC y Access
  en Prisma; los tokens locales estáticos permanecen rechazados.
- La configuración deja demo desactivado por defecto. Habilitar requiere una
  clave privada de 32 bytes en base64url, solo del servidor, y provisión explícita.
  Deshabilitar y reiniciar rechaza sesiones demo nuevas y existentes y conserva
  OIDC. No se modifica `.env`, se crean credenciales de nube ni se añade coste.
- Cuota real: 30 intentos por ventana fija de 60 segundos, global por proceso API;
  configurable mediante `DEMO_SESSION_LIMIT` y `DEMO_SESSION_WINDOW_SECONDS`.
  Cuenta entradas inválidas antes de validación/provisión/firma, devuelve `429`,
  `Retry-After` y mensaje seguro, y vuelve a permitir emisión al acabar la ventana.
  Reiniciar reinicia el contador; no es una cuota distribuida. La prueba usa 2/60
  para cubrir rechazo, solicitudes simultáneas y recuperación. Respuestas de
  disponibilidad/emisión usan `no-store`; CORS expone `Retry-After`.
- La página conserva el login Auth0 y añade Demo Auditor sin contraseña. Explica
  datos sintéticos compartidos y atribución a la cuenta, con estados de carga,
  pendiente, error, indisponibilidad, cuota y reintento mediante Toast. La sesión
  vive en `sessionStorage` de la pestaña; recarga la restaura, logout/expiración
  retiran el token y remontan el contenido para limpiar el estado anterior.
  No hay renovación silenciosa ni sustitución de sesiones Auth0/demo: un conflicto
  exige cerrar sesión. Se corrige el texto pendiente para no anunciar redirección
  de Auth0 durante emisión demo.
- Pruebas en los puntos acordados: Nest HTTP real sin sustituir guards, más
  PostgreSQL para seed repetido, datos retenidos, cuenta inactiva/no provisionada
  o elevada y coexistencia OIDC. El proveedor externo de prueba expone JWKS y firma
  identidades sintéticas; no usa credenciales Auth0 reales. Auditor lee los módulos
  existentes y se rechazan escrituras operativas y administración de acceso.
  React renderiza login, recarga, logout, expiración, reintento, pendientes,
  deshabilitación y conflicto con el SDK externo como frontera.
- Gates completos pasan: formato, lint, tipos, 87 pruebas API, 135 React, 68 HTTP,
  197 PostgreSQL, plantilla de entorno (19 variables), configuración OIDC local
  con valores redactados, convenciones, Prisma validate/migration check y builds
  API/web. `npm audit --audit-level=high` devuelve cero vulnerabilidades.
  Continúa el aviso previo de bundle mayor de 500 kB;
  su medición/mejora no se declara realizada. Los hashes/conteos de 14 tablas
  existentes coinciden antes y después de las suites. El fixture demo elimina
  únicamente su esquema aislado identificado, nunca la base existente.
- QA local en Chrome headless con componentes reales y API/IdP sintéticos:
  60 combinaciones de seis estados, dos temas y anchos 320, 375, 768, 1024 y
  1440 px. Sin overflow, errores de consola ni violaciones de axe; operación
  por teclado y foco de 2 px visibles, movimiento reducido aplicado. Inspección
  visual de login móvil/escritorio y error con reintento. Se reutilizan tokens y
  patrones; Auth0 usa el botón secundario para preservar contraste en ambos temas,
  la acción demo usa el color de enlace y el viewport Toast tiene rol de región.
  Los artefactos sintéticos quedan ignorados en `.scratch/phase-5-access/`.
- Manejo de secretos/logs: clave aleatoria de pruebas en memoria, mensajes seguros
  y ninguna contraseña, clave de firma real o sesión emitida registrada en código,
  documentos o capturas. La corrección paralela de idioma tradujo 14 documentos
  de la skill local `code-review-skill` al inglés; estaba fuera del código producto.
- La revisión de `3d5244e` contra `c66025d` devuelve Spec sin hallazgos y Standards
  con un fallo de limpieza y una sugerencia de duplicación. Se reproduce primero
  el fallo en React: tras bloquear `removeItem`, logout y expiración conservaban
  el perfil y lanzaban excepciones (dos casos rojos). La corrección maneja el
  error, siempre limpia estado/memoria y ofrece cerrar la pestaña si no puede
  retirar el registro guardado. Ambos casos pasan y la suite React completa suma
  135 pruebas. Se centraliza también la regla de rol Auditor exclusivo; los 11
  casos HTTP y cinco PostgreSQL de demo vuelven a pasar, junto con lint, tipos,
  convenciones y builds. Los dos revisores comprueban `feeb8cd` y confirman cierre
  de ambos hallazgos: Standards sin hallazgos pendientes y Spec sin hallazgos
  nuevos. La implementación local queda lista; no cambia la frontera pública.
- Frontera de entrega: todos estos checks son locales. Aún no hay push, CI
  publicado del incremento, activación ni aceptación pública del nuevo botón.
  El fallback de Vercel permanece intacto. La revisión final en dos ejes contra
  `c66025d` queda cerrada en `feeb8cd`, sin bloqueos pendientes. Los commits
  `3d5244e` y `feeb8cd` están únicamente en la rama local `master`; el issue #12
  sigue abierto y no se declara verificado públicamente ni se desbloquean tickets
  mediante cambios del tracker.

## Tickets de Fase 5 aprobados y publicados (2026-10-11)

- El propietario invoca `to-tickets` para spec #11. Se lee el issue completo,
  sin comentarios adicionales, y se comprueba que no hay tickets de Fase 5 ya
  publicados. Se conserva la documentación local pendiente.
- El propietario aprueba y autoriza publicar [cuatro tickets](../pending-work/phase-5-tickets/README.md):
  [#12](https://github.com/EPraz/keelwatch/issues/12), acceso Auditor sin bloqueos;
  [#13](https://github.com/EPraz/keelwatch/issues/13), Manager y escrituras bloqueado
  por #12; [#14](https://github.com/EPraz/keelwatch/issues/14), recorridos accesibles,
  y [#15](https://github.com/EPraz/keelwatch/issues/15), medición acotada, ambos
  bloqueados por #13 y sin dependencia entre sí. Cada acceso incluye API, UI y
  pruebas; no hay refactor previo independiente ni tickets horizontales por capa.
- Los cuatro issues tienen `ready-for-agent`, vínculo nativo de sub-issue a #11 y
  bloqueos nativos donde corresponden. La lectura posterior comprueba cuerpos
  exactos, etiquetas, estado abierto, cuatro relaciones padre y las tres dependencias.
  #11 conserva contenido, título y estado abierto; no se editan issues anteriores.
- Formato documental y `git diff --check` pasan. No cambia código, configuración
  de runtime ni esquema; no aplican pruebas ni builds a esta publicación. Los
  documentos siguen locales, sin commit ni push.
- Frontera inicial: #12 puede comenzar; #13–#15 permanecen bloqueados hasta el
  cierre de sus dependencias. La publicación no inicia implementación ni cierra Fase 5.

## Especificación de Fase 5 publicada (2026-10-11)

- El propietario invoca `to-spec`. Se sintetiza el alcance confirmado en
  [la copia local de la especificación](../pending-work/phase-5-spec.md), con 36 historias,
  decisiones, pruebas y exclusiones, sin iniciar implementación.
- El propietario confirma dos puntos de prueba existentes: HTTP de la aplicación para emisión
  real, autorización y persistencia; interacción renderizada de login y sesión para
  recarga, expiración, errores y cambio de rol. Los cuatro recorridos se verificarán
  públicamente y se reutilizarán las suites de los módulos.
- Tras confirmar los puntos de prueba, el propietario autoriza publicar. Se crea
  [spec #11](https://github.com/EPraz/keelwatch/issues/11) con `ready-for-agent`.
  La lectura posterior verifica estado abierto, etiqueta y coincidencia exacta del
  cuerpo publicado con la copia local. No se modifican issues anteriores.
- Prettier pasa para el borrador y `git diff --check` pasa. No cambian código ni
  esquema; las pruebas de implementación y los builds no aplican a esta síntesis.
- Siguiente paso: `to-tickets` para dividir #11 en incrementos verticales; no se
  crean tickets ni se declara implementada o completa Fase 5 en esta publicación.

## Alcance de Fase 5 confirmado (2026-10-11)

- Entrevista `grill-with-docs` cerrada con confirmación del propietario. El alcance
  mínimo acordado sustituye la propuesta inicial de comportamiento de producción;
  Fase 5 sigue pendiente de especificación e implementación.
- Restricción confirmada para todo el proyecto: ningún coste adicional. El
  propietario confirma que el despliegue actual es gratuito; no se contratarán
  recursos o servicios pagos. Las referencias previas a planes pagos describen
  una preparación histórica, no autorizan gastos ni describen el hosting actual.
- Se usará el sitio público para cuatro recorridos críticos: acceso/Fleet con
  ambos roles; certificados y estado de Compliance; asignaciones y solapamientos
  de Crew; ciclo de vida, conflicto e historial de Maintenance. Se reutilizarán
  pruebas existentes y se automatizará lo necesario para el nuevo acceso demo.
- Prioridad de experiencia: visitantes deben poder entrar como Manager o
  Auditor desde botones en el login sin copiar credenciales. El propietario
  acepta emitir sesiones temporales desde el servidor para cuentas demo
  identificadas, conservando el login normal de Auth0. Se descarta rellenar la
  contraseña en el navegador como mecanismo para ocultarla a los visitantes.
  Se aceptan datos sintéticos compartidos: Demo Manager puede crear, editar,
  archivar y cancelar registros operativos; Demo Auditor solo consulta. Los
  cambios permanecen al cerrar sesión y son visibles para otros visitantes;
  Activity identifica la cuenta demo, no al visitante individual. Ninguna
  cuenta demo puede administrar usuarios o roles.
- Se aceptan sesiones demo de una hora, conservadas al recargar la pestaña.
  Al expirar, se vuelve a entrar con un clic; cambiar de rol requiere cerrar
  sesión y seleccionar el otro botón, limpiando el estado del rol anterior.
- Se aceptan límites configurables para emitir sesiones y realizar escrituras
  demo, con mensajes claros para reintentar. La API existente permitirá desactivar
  el acceso demo mediante configuración sin afectar el login de Auth0. Las cuotas
  concretas se definirán en la especificación o implementación; no hay valores
  numéricos ni umbrales de rendimiento aprobados en esta entrevista.
- El cierre exige acceso demo, pruebas de autenticación y permisos, verificación
  de los cuatro recorridos, correcciones de accesibilidad y una medición pequeña
  de rendimiento con contexto. Se conservan los logs y health checks existentes.
  Quedan fuera backups periódicos, cualquier exportación/restauración, monitoreo
  permanente, objetivos de disponibilidad e infraestructura adicional de pago.
- La excepción a OIDC queda registrada en
  [ADR-0008](./flagship/architecture/decisions/0008-public-demo-access.md), el
  roadmap refleja el alcance acordado y `DemoAccount` queda definido en el glosario.
  Siguiente paso: invocar `to-spec`, después `to-tickets`; este cierre de entrevista
  no inicia código ni declara Fase 5 completa.
- Validación de este incremento documental: Prettier pasa para los ocho archivos
  modificados o añadidos, `git diff --check` pasa y los destinos de las referencias
  nuevas existen. No se ejecutan pruebas, Prisma ni builds: no cambia código,
  configuración de runtime ni esquema; los gates de implementación siguen pendientes
  para Fase 5. Los cambios permanecen locales, sin commit ni publicación.

## Activación de CI y verificación pública por roles (2026-10-10)

- El propietario autoriza corregir CI y verificar el despliegue antes de definir
  el alcance de Fase 5. GitHub confirma `master` como rama por defecto; el workflow
  escuchaba pushes a `main` y no tenía ejecuciones registradas. Además, `.github/`
  estaba excluido por `.gitignore`: el workflow solo existía localmente y GitHub
  confirma cero workflows. Se permite versionar únicamente `quality.yml` y se
  cambia el filtro a `master`, conservando los checks y PostgreSQL efímero.
- La ejecución real del quality gate en `9cfa81d` termina en `success`: formato,
  lint, typecheck, pruebas API/web, integración, HTTP/PostgreSQL, plantilla de
  entorno, convenciones, Prisma validate/migration check, builds y dependency
  audit pasan. PostgreSQL efímero aplica migraciones y seed desde cero.
- El commit `9cfa81d` publica el workflow y GitHub inicia por push el quality gate
  https://github.com/EPraz/keelwatch/actions/runs/38113126277. Vercel confirma su
  despliegue exitoso. La API pública referenciada por la SPA responde 200 en
  `/health/live` y `/health/ready`; `/access/me` y `/vessels` responden 401 sin
  autenticación. Son checks HTTP reales, no aceptación de sesión por roles.
- CUA devuelve inventario vacío y el navegador integrado no está disponible.
  El propietario confirma que todos los escenarios solicitados funcionaron en
  el dominio público: login/logout, lectura y recarga con ambos roles, edición
  Manager y ausencia de edición Auditor. Esta aceptación manual se atribuye al
  propietario, no a automatización del navegador. El cierre de Fase 5 todavía
  no se declara. CI y la comprobación pública quedan cerrados; el siguiente paso
  es definir el alcance mínimo de Fase 5 con `grill-with-docs`.

## Rutas directas de la SPA en Vercel (2026-10-10)

- El propietario reporta que la portada desplegada abre, pero recargar una ruta
  interna o regresar del login produce el 404 del proveedor. React usa
  BrowserRouter y la configuración original solo incluía el fallback de Render.
- Se añade apps/web/vercel.json, para un proyecto con Root Directory apps/web, con
  el rewrite oficial de Vercel para servir index.html en rutas de la SPA. Esto
  permite que React resuelva /app, /sign-in y /auth/callback también en navegación
  directa. La API conserva su URL absoluta de Render en VITE_API_URL.
- La entrega pública de rutas internas queda verificada tras el despliegue de
  `45eb167`. Referencia: https://vercel.com/docs/frameworks/frontend/vite.
- Investigación HTTP del dominio aportado por el propietario, repetible con
  `curl.exe -i https://keelwatch-chi.vercel.app/sign-in`: `/` e `/index.html`
  responden 200 con el contenedor de React; `/sign-in`, `/app` y `/auth/callback`
  responden 404, `Content-Type: text/plain` y `x-vercel-error: NOT_FOUND`.
  Los assets JS y CSS referenciados por la portada responden 200 con sus tipos
  correctos. El fallo observado ocurre en el routing del host, antes de React.
- GitHub registra un despliegue Production exitoso del commit `f98f3fe` el
  2026-10-10 a las 16:19:44 UTC. Ese commit no contiene `vercel.json` en la raíz
  ni en `apps/web`; antes de publicar, la configuración estaba sin versionar.
  Prettier aprueba `apps/web/vercel.json`, cuyo rewrite coincide con la guía
  oficial para Vite SPA. El commit nuevo incluye el archivo; redesplegar el
  commit anterior no incorporaba cambios locales.
- No se inspeccionó el dashboard de Vercel. El resultado del despliegue demuestra
  que el proyecto consumió el fallback de `apps/web/vercel.json`. La comprobación
  del callback solo prueba entrega del HTML; no verifica una sesión OIDC completa.
- El propietario autoriza publicar la corrección y verificar el despliegue.
  Antes de publicar, el build de producción web, Prettier de ambos archivos y
  `git diff --check` pasan. Permanece el aviso conocido de tamaño del bundle;
  este cambio solo añade configuración de routing del host y evidencia.
- Publicación autorizada en `origin/master`: `45eb167`, con despliegue Production
  exitoso confirmado por GitHub/Vercel el 2026-10-11 a las 04:46:54 UTC
  (2026-10-10 en America/Bogota). En `https://keelwatch-chi.vercel.app`, `/`,
  `/sign-in`, `/app`, `/auth/callback` y `/app/vessels` responden 200,
  `Content-Type: text/html`, sin `x-vercel-error`, y entregan exactamente el mismo
  HTML de la SPA. JS y CSS siguen respondiendo 200 con sus tipos correctos.
  El repro inicial pasa tras el despliegue; queda resuelto el 404 del host.

## Preparación del commit de cierre y despliegue (2026-10-10)

- El propietario solicita consolidar los cambios pendientes de Fase 4 para
  publicar la versión actual: feedback compartido, filtros, paginación de cinco
  registros, actividad de mantenimiento autorizada y ajustes responsive.
- Verificación repetida: formato, lint, typecheck, 87 pruebas API, 125 React,
  57 integración, convenciones, Prisma validate, comparación de esquema de
  migraciones, check:env y builds API/web aprobados. npm audit informa cero
  vulnerabilidades con el lockfile actual. Se conserva el aviso de bundle web
  de 762.42 kB minificado / 203.93 kB gzip.
- El propietario cambia la conexión a PostgreSQL local antes de la suite:
  test:postgres repite los 192 casos HTTP/PostgreSQL correctamente. Los conteos
  y fingerprints SHA-256 de las 14 tablas coinciden antes y después; se conservan
  los registros existentes. No se ejecutan migraciones ni seeds contra la base
  remota durante este cierre.
- Se revisan las capturas sintéticas existentes y se incluye el informe de
  Maintenance antes excluido por design_review*. La aceptación funcional y el
  QA responsive conservan su atribución y fecha anteriores; no se declara una
  nueva ejecución manual ni conformidad WCAG completa.
- El primer build de Render falló en b8e30d3 porque ese commit referencia
  apps/api/scripts/prisma-cli.mjs sin incluirlo. El archivo está versionado desde
  27b2091 y su sintaxis es válida; GitHub master todavía apuntaba a b8e30d3 al
  diagnosticar el fallo. Publicar el historial local y este cierre es el siguiente
  paso para volver a construir. La verificación del despliegue público sigue
  pendiente y no forma parte de la aceptación local de Fase 4.

## Cierre local de Fase 4 confirmado (2026-10-09)

- El propietario confirmó el cierre tras aceptar el QA funcional y resolver las
  observaciones de diseño, feedback y espaciado responsive. Las menciones anteriores
  de QA pendiente son registros históricos, reemplazados por esta aceptación.
- Los tres incrementos #8, #9 y #10 cubren órdenes, edición concurrente, ciclo de
  vida e historial completo. Se actualiza el roadmap con sus cuatro resultados
  completados. GitHub confirma #8, #9 y #10 como CLOSED/completed; la especificación
  #7 conserva su estado abierto y recibe un comentario con la evidencia de cierre
  y la decisión de paginación. No se modifican issues de fases anteriores.
- Evidencia consolidada: 87 pruebas API, 125 React, 57 integración y 192
  HTTP/PostgreSQL; formato, lint, typecheck, convenciones, Prisma validate y
  migration check, builds API/web aprobados en las verificaciones registradas.
  Sin cambios posteriores de API/esquema; el último ajuste CSS pasa formato y build.
- Revisión visual final: 48 vistas en dos temas y seis anchos
  (320/375/768/1024/1280/1440 px), sin overflow ni errores de ejecución.
  Se comprueba padding base, navegación con Enter, foco y movimiento reducido.
  El ciclo manual autenticado se atribuye al propietario, no al harness sintético.
- Se conservan los límites conocidos de contraste de botones naranjas y el aviso
  de bundle web >500 kB. No se acredita WCAG completo ni despliegue público.
  El cierre no modifica el estado de fases anteriores ni inicia Fase 5.

## Espaciado responsive de Maintenance (2026-10-09)

- Se comparó Crew composition y Assignment plans con Maintenance: Crew usa el
  padding base de `.vessel-activity`; Maintenance lo reducía a 16 px hasta 768 px.
  La diferencia de ancho interior era real, además del efecto visual del borde.
- Se elimina la excepción exterior de Maintenance e historial. Ambas secciones
  usan el clamp compartido (24 px en móvil pequeño), conservando padding compacto
  solo en formularios anidados. Se mantienen los bordes existentes de Crew.
- La revisión a 768 px detectó nombres fragmentados en la tabla de cinco columnas;
  Maintenance usa las tarjetas existentes hasta 1024 px para mantener legibilidad.
- [Revisión y capturas](../.design/maintenance/DESIGN_REVIEW.md) documentan la
  referencia visual, comprobación responsive y límites. Cambio únicamente CSS:
  formato y builds pasan; las pruebas funcionales previas permanecen aplicables.

## Feedback compartido y aceptación del propietario (2026-10-09)

- El propietario confirmó que todos los puntos restantes del procedimiento de
  Maintenance funcionan, incluidos ciclo, cancelación, Auditor y navegación.
  Esta evidencia manual se atribuye al propietario y reemplaza la brecha funcional
  de aceptación anotada en los intentos iniciales del agente.
- Sus tres observaciones nuevas se implementan: Toast/ToastProvider compartidos
  para éxitos y fallos en Access, Fleet, Compliance, Crew y Maintenance; contraste
  del texto inicial resuelto con tokens del tema; Reset en Maintenance al seleccionar
  filtros distintos de All, incluso antes de aplicar. Reset conserva parámetros de
  otras secciones y vuelve a la primera página. Refresh permanece con All.
- Los toasts se apilan arriba a la derecha fuera del flujo de la página, conservan
  acciones de recuperación, referencias seguras y validación junto a los campos.
  Éxitos duran 8 segundos y pausan con hover/foco; errores requieren cierre manual.
  No se enfoca automáticamente una confirmación. Timers se limpian al desmontar;
  nuevas revisiones de Maintenance y guardados de Crew renuevan la confirmación.
- Gates finales: 125 pruebas React aprobadas; formato, lint sin warnings, typecheck,
  convenciones y builds API/web aprobados. Texto introductorio, nota clean-room y
  toasts sin avisos de contraste en las vistas verificadas. Sigue el límite heredado
  de contraste de botones naranjas y el aviso de bundle >500 kB (762.42 kB).
- Pruebas React cubren portal, apilado, cierre, reintento, temporización, pausa,
  limpieza de timers, Reset/URL y fallo de inicio de sesión con acción recuperable.
  Capturas de componentes reales con lecturas sintéticas: 40 vistas de listado,
  detalle, inicio y feedback, en ambos temas y 320/375/768/1024/1440 px; sin overflow
  ni errores de ejecución, navegación de páginas con Enter y foco en encabezados.
- Estos ajustes no cambian API, esquema, migraciones ni permisos. Siguen vigentes
  los 192 HTTP/PostgreSQL y los fingerprints verificados en la sección anterior.
  La aceptación funcional local está confirmada; los nuevos ajustes de feedback
  pueden revisarse en la aplicación recargada. No se publica ni despliega.

## Correcciones de QA de Maintenance (2026-10-09)

- Reportes del propietario: separación visual respecto a la base existente,
  filtros dispersos, filas demasiado altas, paginación extensa, cursor de espera
  en botones deshabilitados y ausencia de Maintenance en Vessel Activity.
  El propietario confirmó que el escenario de conflicto en dos pestañas funciona.
- Se reutilizan el panel de filtros de Compliance, tabla/tarjetas de Fleet,
  formularios y paginación existentes, tipografías y tokens compartidos. Se ajustan
  detalle, contraste de tarjetas móviles, responsables con nombres repetidos y
  distribución responsive. AGENTS.md exige consultar los patrones implementados
  antes de nuevas UI y compararlos en escritorio y móvil.
- Listado e historial ahora muestran **5 registros por página**, cambio solicitado
  durante QA que reemplaza el tamaño anterior de 20. La fecha sigue siendo opcional
  en Open y obligatoria para Plan, junto con responsable elegible. Títulos iguales
  siguen permitidos: el identificador de orden distingue los registros.
- Vessel Activity incluye creación, edición y transición de Maintenance de esa
  embarcación únicamente con permisos maintenance:read y activity:read comprobados
  en servidor. El historial completo sigue en el detalle de cada orden.
- Verificación: 192 HTTP/PostgreSQL, 87 pruebas API, 122 React y 57 integración;
  typecheck, formato del código modificado, convenciones, Prisma validate y
  migration check, builds API/web. Las 14 tablas conservan sus fingerprints
  tras la suite PostgreSQL; no se borraron registros del propietario.
- Capturas de componentes reales con datos sintéticos y lecturas simuladas en
  Chrome aislado: oscuro/claro, 320/375/768/1024/1440 px, sin overflow ni errores
  de ejecución. Enter pagina listado/historial y enfoca sus encabezados; movimiento
  reducido emulado. Lint excluye artefactos temporales .scratch, incluido el perfil
  Chrome aislado, y conserva la comprobación de todo el código del producto.
  Este harness no utiliza la sesión Auth0 ni acredita el ciclo manual
  completo en la aplicación. Permanece el aviso conocido de bundle >500 kB.
  Axe detecta contraste insuficiente heredado de la base en botones naranjas y
  algunos textos secundarios del tema claro; esta revisión no acredita WCAG completo.
- Fase 4 sigue abierta hasta registrar QA manual de ciclo completo, cancelación
  y lectura Auditor. La guía de aceptación requiere ahora solo 5 ediciones para
  probar la paginación del historial.

## Tercer incremento de Fase 4 — ticket #10 (2026-10-09)

- Implementación local de [#10](https://github.com/EPraz/keelwatch/issues/10),
  historial completo desde el detalle de MaintenanceOrder para Manager y Auditor.
  Endpoint propio requiere `maintenance:read`, `fleet:read` y `activity:read`;
  comprobación de orden/embarcación antes de consultar Audit.
- Se reutilizan eventos persistidos de creación, edición y transición, con actor,
  fecha, valores old/new allowlisted y motivos conocidos. Decoder acotado valida
  enums, fechas y IDs, descarta metadata desconocido/malformado y nunca devuelve
  payloads, email o externalSubject. Responsables históricos se resuelven por
  display name aunque después estén inactivos; no se reconstruye estado por eventos.
- Cursor por ID de evento scoped a la orden; fecha/ID descendentes y 20 eventos
  por página. Prueba con 23 eventos de timestamp idéntico alcanza páginas 20/3
  sin duplicados; una escritura entre páginas no desplaza los eventos antiguos.
  Cursor ajeno/inexistente/malformado rechazado. Órdenes finales y vessels
  archivados conservan historial. Lecturas no escriben ni auditan.
- UI presenta creación, cambios de campos, estados y motivo en el ledger existente,
  con Older/Newer history, loading/vacío/pending/403/404/401/503 y retry de lectura.
  Paginación mueve foco al encabezado. Cambio de orden reinicia la página; requests
  abortados y guards ignoran respuestas tardías de otras órdenes/páginas.
- Una escritura confirmada actualiza el historial desde la página más reciente.
  Si la lectura falla, la confirmación y los borradores permanecen visibles;
  Retry history read no reenvía la mutación. CSS reutiliza tokens existentes y
  permite envolver controles y contenido largo en viewports pequeños.
- Gates automáticos: formato, lint sin warnings, typecheck, convenciones, entorno,
  Prisma validate/migration check y builds API/web. 87 pruebas API, 122 React,
  57 integración y 191 HTTP/PostgreSQL. Casos de historial: 13 HTTP/PostgreSQL
  y 8 React, más recuperación integrada en detalle. Contrato generado OpenAPI.
  Axe sin violaciones estructurales en historial vacío/con eventos; contraste
  excluido en JSDOM. Persiste aviso del bundle web mayor de 500 kB (757.59 kB).
- Sin nueva migración: 12 migraciones aplicadas, ninguna pendiente. Fingerprints
  de las 14 tablas previas sin cambios; fixtures eliminan solo datos propios.
- Revisión Standards/Spec contra base aprobada `10509ff` y commit `74a8092`:
  Standards sin hallazgos materiales ni smells relevantes; Spec sin defectos de
  implementación ni scope creep. Permanece una brecha conocida de aceptación
  manual, detallada a continuación.
- **Aceptación manual pendiente:** CUA volvió a devolver browsers/apps vacíos.
  Computer Use detectó una ventana Chrome de Keelwatch, pero caducó la primera
  aprobación de lectura. En el único reintento detuvo el acceso al no poder
  determinar la URL actual con suficiente confianza para aplicar su política.
  No se realizaron acciones de interfaz.
  Tras recibir la URL local, se pudo leer la sesión Manager y navegar a Fleet;
  carga seguida de token inválido/expirado, repetido con Try again. API health
  live `ok`, sin escrituras. Se pidió renovar la sesión manualmente porque
  Computer Use prohíbe automatizar autenticación; QA Maintenance sigue pendiente.
  [Guía reproducible](./maintenance-acceptance.md) separa pruebas ejecutadas de
  demo manual pendiente: lifecycle/cancelación como Auditor, conflicto en dos
  pestañas y más de una página, 320/375/768/1024/1440 px, teclado/foco, consola
  y movimiento reducido. La automatización no sustituye esa evidencia renderizada.
- #8/#9/#10 permanecen abiertos; no se publica ni se afirma readiness de despliegue.
  Los tres incrementos de código de Fase 4 están implementados localmente, pero
  la fase continúa abierta hasta completar el QA manual y registrar sus resultados.

## Segundo incremento de Fase 4 — ticket #9 (2026-10-09)

- Implementación local de [#9](https://github.com/EPraz/keelwatch/issues/9):
  acciones explícitas Plan, Start, Block, Resume, Close y Cancel desde el detalle.
  Grafo exacto impuesto en servidor; Closed/Cancelled son finales. Cancelación
  desde cualquier estado no final, con motivos fijos distintos de bloqueo.
- Plan requiere fecha objetivo y responsable elegible; Plan/Start/Resume revisan
  elegibilidad actual. Close/Cancel conservan responsables que después pierden
  elegibilidad. Las órdenes existentes siguen gestionables en vessels archivados.
- Transiciones comparten revisión y bloqueo de fila con edición. Carreras entre
  edición/transición y transición/transición tienen un ganador; el perdedor recibe
  `MAINTENANCE_STALE_WRITE`. Cambio de estado, motivo, revisión y auditoría con
  old/new state, acción y correlation ID se confirman en una sola transacción.
  Fallos forzados de auditoría revierten estado/revisión.
- Migración aditiva `20261009010000_maintenance_lifecycle_reason`: motivo actual
  nullable y constraint de compatibilidad con Blocked/Cancelled. 12 migraciones
  locales aplicadas, sin reset/truncate/reseed. Huellas y conteos de las 14 tablas
  previas permanecen iguales. Prisma regenerado y API local health live `ok`.
- UI conserva acción/motivo durante conflictos repetidos, muestra cambios de
  estado y campos, exige revisión y envío explícitos, y retira acciones invalidadas.
  Resultado incierto exige consultar el estado antes de otro intento; la recuperación
  solo reintenta lecturas. Éxito confirmado permanece visible si falla el refresh.
- Ambos formularios permanecen montados durante refresh/fallo de lectura: editar
  campos no borra la intención de transición, y una transición no borra el borrador
  de campos. Mientras se recarga o tras un estado final quedan bloqueados; un
  borrador final permanece visible sin controles para guardarlo. Una nueva revisión
  recibida por refresh exige revisión explícita antes de actuar sobre ella.
- Gates automáticos: formato, lint sin warnings, typecheck, auditoría de convenciones,
  ejemplos de entorno, Prisma validate/migration check y builds API/web. API unitarias
  87, React 113, integración 57, HTTP/PostgreSQL 178; 31 casos específicos del ciclo
  de vida y 47 del registro/edición. Contratos de respuesta y transición generados
  desde OpenAPI. Axe sin violaciones estructurales en validación del formulario.
  Persiste el aviso del bundle web mayor de 500 kB.
- Revisión Standards/Spec contra la base aprobada `4154a85`: corregidos pérdida
  de drafts/intención entre formularios y acciones mostradas contra una revisión
  antigua. Revisión de correcciones sin nuevos defectos materiales.
- **Aceptación visual pendiente:** CUA devuelve inventario de browsers/apps vacío.
  Falta demo responsive/teclado de crear, planificar, iniciar, bloquear, reanudar,
  cerrar y cancelar otra orden, además de conflictos en dos pestañas, consola,
  foco y movimiento reducido en 320–375/768/1024/1440 px.
- #8 sigue abierto por su QA; #9 está implementado localmente pero no cerrado.
  Fase 4 permanece abierta. Siguiente incremento:
  [#10](https://github.com/EPraz/keelwatch/issues/10), historial completo paginado.

## Primer incremento de Fase 4 — ticket #8 (2026-10-09)

- Implementación local de [#8](https://github.com/EPraz/keelwatch/issues/8),
  bajo la especificación [#7](https://github.com/EPraz/keelwatch/issues/7).
  Crear órdenes Open, listar y filtrar por estado/prioridad con páginas de 20,
  inspeccionar detalle con identidad de embarcación y editar cinco campos.
- Manager escribe y Auditor consulta mediante permisos Maintenance/Fleet
  impuestos por el servidor. El selector paginado solo expone ID y nombre de
  usuarios activos elegibles; revisa elegibilidad al asignar y conserva responsables
  posteriormente inelegibles al editar otros campos.
- Revisión esperada, bloqueo de fila y auditoría atómica: una edición concurrente
  gana y otra devuelve `MAINTENANCE_STALE_WRITE`; no-ops no incrementan ni auditan,
  pero las revisiones obsoletas siguen rechazadas. Un fallo de auditoría revierte
  la escritura. La creación bloquea la embarcación y comprueba su estado activo
  dentro de la transacción, incluyendo un archivado concurrente.
- React conserva el borrador, muestra cambios y permite elegir valores antes de
  guardar explícitamente; recupera conflictos repetidos y nunca reintenta writes
  automáticamente. Un resultado de creación incierto exige consultar órdenes
  existentes antes de habilitar otro intento; una lectura fallida bloquea ese paso.
  Requests obsoletos se abortan y respuestas tardías se ignoran, también al cambiar
  la sesión. El éxito confirmado se conserva si falla una lectura posterior.
- Migración aditiva `20261009000000_maintenance_orders` aplicada localmente:
  11 migraciones y ninguna pendiente. Sin reset, truncate ni reseed.
  Comparación de conteos y huellas: datos previos idénticos en 13 tablas.
- Gates automáticos: formato, lint sin warnings, typecheck, auditoría de
  convenciones, ejemplos de entorno, validación Prisma, generación de SQL de
  migración y builds API/web. Unitarias API: 87; React: 105; integración: 57;
  HTTP/PostgreSQL: 145, incluidas 45 de mantenimiento. Contrato web verificado
  contra OpenAPI y axe sin violaciones estructurales en el formulario.
  El build web mantiene el aviso de bundle mayor de 500 kB.
- Revisión paralela Standards/Spec contra `29437a8`: corregidos recuperación con
  lectura fallida, selección al paginar, cambio de sesión, archivado concurrente,
  errores junto a campos e identidad legible de embarcación.
- **Pendiente para cerrar #8:** demo renderizada responsive, teclado, consola y
  conflicto en dos pestañas. CUA no tiene navegadores conectados; IAB y Chrome
  devuelven `Browser is not available`. No se sustituye ese gate con pruebas DOM.
  Verificar creación/edición y conflicto repetido en 320–375, 768, 1024 y 1440 px,
  foco visible, movimiento reducido y vistas Manager/Auditor/archivada.
- La API local volvió a estar disponible tras regenerar Prisma; health live
  devuelve `status: ok`. Fase 4 sigue abierta: después del QA de #8 quedan
  [#9](https://github.com/EPraz/keelwatch/issues/9) (ciclo de vida) y
  [#10](https://github.com/EPraz/keelwatch/issues/10) (historial completo).

## Preparación de Fase 4 — mantenimiento y concurrencia (2026-10-08)

- Entrevista `grill-with-docs` en curso para preparar el alcance completo de la
  siguiente fase. No se inicia implementación con decisiones aún pendientes.
- Primera ronda confirmada: órdenes vinculadas directamente a una embarcación,
  con categoría, prioridad, responsable y fecha objetivo; sin inventario, repuestos,
  costes ni mantenimiento recurrente.
- Responsable entre usuarios activos de Keelwatch con permiso de mantenimiento,
  distinto de CrewMember. Operations Manager gestiona y Auditor consulta; no se
  incorpora un nuevo rol. Se registran MaintenanceOrder y MaintenanceAssignee
  en el glosario.
- El propietario excluye los avisos y recordatorios de mantenimiento. Se retira
  ese resultado del alcance de Fase 4 en el roadmap; no afecta las notificaciones
  de Compliance existentes.
- Segunda ronda confirmada: Abierta → Planificada → En progreso → Cerrada;
  En progreso → Bloqueada → En progreso, con motivo al bloquear. Cancelación desde
  cualquier estado no final con motivo; Cerrada y Cancelada son finales y conservan
  historial.
- Alta con título, categoría y prioridad; responsable y fecha objetivo pueden
  completarse antes de planificar y son obligatorios para esa transición.
  Cualquier Operations Manager puede gestionar una orden aunque tenga otro
  responsable; Auditor consulta.
- Una escritura desactualizada se rechaza, conserva el borrador y permite revisar
  los cambios actuales antes de confirmar un nuevo guardado. La protección también
  cubre transiciones de estado.
- Entrada desde Vessel Workspace, lista con filtros y paginación y detalle propio
  para edición, transiciones e historial completo de la orden.
- El propietario recuerda que el objetivo es una demo de portfolio. Se reduce la
  entrevista: las decisiones rutinarias se presentarán como valores predeterminados
  en una propuesta breve, en lugar de abrir rondas por cada caso límite. El alcance
  acordado se conserva; la propuesta final y sus criterios de aceptación aún deben
  consolidarse. No se inicia implementación en esta preparación.
- El propietario invoca `to-spec` y `to-tickets`. Preparados una especificación
  completa y tres borradores verticales: gestión de órdenes y recuperación de
  ediciones concurrentes; ciclo de vida; historial completo por orden. Dependencias
  propuestas lineales 1 → 2 → 3, sin ticket de infraestructura o refactor previo.
- Fronteras de prueba propuestas: HTTP con PostgreSQL real y React para interacción
  y recuperación, siguiendo #5/#6. Las skills requieren confirmar esas fronteras
  y aprobar la división antes de publicar. Los borradores siguen locales, sin nuevos
  issues ni modificaciones a los anteriores.
- La especificación reúne los detalles rutinarios como valores predeterminados
  propuestos: listas demo pequeñas, fecha de calendario, revisión para escrituras,
  motivos cerrados e historial paginado. No añade avisos ni servicios externos.
- El propietario acepta las fronteras de prueba y la división completa. Publicada
  la [especificación #7](https://github.com/EPraz/keelwatch/issues/7),
  `[Spec] Phase 4: MaintenanceOrder workflow, concurrency and audit`, con
  `ready-for-agent`. Incluye 36 historias, decisiones, pruebas y exclusiones.
- Publicados y verificados los tres cortes con `ready-for-agent`:
  [#8](https://github.com/EPraz/keelwatch/issues/8), gestionar órdenes y recuperar
  ediciones concurrentes; [#9](https://github.com/EPraz/keelwatch/issues/9), controlar
  el ciclo de vida con transiciones versionadas; y
  [#10](https://github.com/EPraz/keelwatch/issues/10), consultar historial completo
  y verificar Fase 4. Son sub-issues nativos de #7, con bloqueos nativos
  #8 → #9 → #10; #8 no tiene bloqueadores.
- Verificación: comparación de los cuatro cuerpos completos con los borradores,
  estado abierto, etiquetas, sub-issues y bloqueos mediante GitHub API. Ningún
  issue anterior fue modificado ni cerrado. No se implementa código ni se ejecutan
  pruebas o migraciones de aplicación durante esta publicación documental.

## QA móvil de composición — ajustes y diagnóstico (2026-10-08)

- Las capturas del propietario muestran filtros desalineados: la ayuda de fecha
  afectaba la alineación inferior del flex y Refresh quedaba en otra fila.
  Fecha/función ahora usan columnas alineadas arriba; Apply/Refresh comparten
  una fila de acciones y ambos ocupan el mismo ancho en móvil.
- Pasan 95 pruebas web, formato, lint, tipos, convenciones y builds.
  Se conservan los parámetros URL, los aborts y los reintentos de lectura.
  Un caso nuevo verifica que paginar no borre filtros aún no aplicados; las
  respuestas conservan la clave de consulta para ocultar resultados de otra página.
- El propietario confirma que el scroll móvil se detiene antes del último evento.
  La inspección de shell y Activity no muestra altura fija, overflow de recorte
  ni interceptores de scroll. No hay navegador conectado para reproducir.
  El diagnóstico aportado desde Vessel Workspace llega al límite del documento:
  scrollY/máximo 4693 px, viewport 1024 px, ocho eventos, último evento terminado
  en 946 px. El propietario confirmó que al ajustar el Zoom del modo responsive
  a 50% / Fit to window Activity aparece completo. El recorte era de la vista
  emulada, no del documento; no se cambia el scroll de la aplicación.
  Esta comprobación resuelve el síntoma concreto; no completa por sí sola toda
  la aceptación manual del nuevo flujo ni cierra #6.

## Composición por fecha — ticket #6 (2026-10-08)

- Implementada dentro de Vessel Workspace, separada del historial de planes:
  fecha efectiva UTC del servidor, función demo opcional y páginas de 20 planes.
  Los filtros se aplican antes de paginar, con límites inclusivos, cancelados
  excluidos, orden estable y consulta de embarcaciones archivadas.
- API protegida por `crew:read` y `fleet:read`; Manager y Auditor consultan.
  La respuesta OpenAPI genera el tipo web y explica la evaluación de todo el plan
  con las reglas de #5. La evidencia se consulta por los miembros/tipos de la página,
  incluyendo renovaciones fuera de la primera página del historial.
- Fecha, función y página usan `compositionDate`, `compositionRole` y
  `compositionPage`, sin reemplazar los parámetros del historial o selector.
  Los cambios de filtro reinician solo composición; atrás/adelante conservan estado.
  Las lecturas obsoletas se abortan y no sustituyen resultados vigentes.
- Vacío, filtro sin resultados, página fuera de rango, validación, acceso denegado,
  embarcación ausente e indisponibilidad tienen mensajes diferenciados.
  Hay refresh/reintento de lectura explícitos, sin polling ni nuevas dependencias.
- Crear/cancelar confirma la escritura y actualiza composición, historial y Activity.
  Si falla una lectura posterior, se conserva la confirmación y el reintento no
  repite la escritura. Auditor no recibe controles de alta/cancelación.
- Revisión contra `47a7696`: Standards sin hallazgos. Spec identificó pérdida de
  confirmación cuando Activity devolvía 401/403/404; corregida con confirmación
  genérica fuera del contenido protegido y tres casos de regresión nuevos.
- Evidencia automatizada: 20 casos React nuevos y 26 HTTP/PostgreSQL nuevos.
  Suites finales: 87 API, 94 web, 57 HTTP y 100 PostgreSQL; lint, tipos,
  convenciones, Prisma validate/diff/status, configuración y builds pasan.
  Diez migraciones al día; las 14 tablas conservan cantidades y SHA-256.
  Sin cambios de esquema. Persiste el aviso conocido de bundle web: 708 kB.
- #5 cuenta con aceptación manual del propietario y está cerrado. #6 tiene
  implementación y pruebas automatizadas; faltan los checks renderizados propios
  de este nuevo flujo a 320/375/768/1024/1440 px, teclado y consola, porque esta
  sesión no tiene navegador conectado. No se declara Fase 3 completa todavía.
  Los gates públicos de CI, OIDC/HTTPS y despliegue siguen independientes.

## Cierre de #5 y aclaración de QA (2026-10-08)

- El propietario confirmó que realizó la QA manual solicitada y que la
  implementación #5 funcionó. Esa confirmación completa la aceptación manual;
  no quedan pruebas adicionales de #5 solicitadas al propietario.
- #5 está cerrado con autorización del propietario. Las notas anteriores de
  QA pendiente y ticket abierto describen el estado previo a esa confirmación.
- La sesión del agente no dispone de navegador para repetir de forma independiente
  la verificación renderizada. Esta limitación de corroboración del agente no
  invalida la QA del propietario ni constituye un bloqueo para iniciar #6.

## Desplazamiento suave global (2026-10-08)

- El documento usa `scroll-behavior: smooth` para desplazamientos internos y
  revelado por foco, incluidos los mensajes de confirmación/validación existentes.
  Se conserva la gestión de foco accesible de los formularios.
- `scroll-padding-top` deja espacio para el encabezado fijo de escritorio;
  en tablet/móvil usa el margen de la escala existente, sin sumar un header fijo.
- La preferencia `prefers-reduced-motion: reduce` mantiene `scroll-behavior: auto`.
  No se añaden timers, dependencias ni animaciones de navegación entre rutas.
- Verificación visual del movimiento pendiente: no hay navegador conectado.
  El scroll suave no anima ajustes de posición causados por cambios de altura del DOM.
- Formato, lint, typecheck, 87 pruebas API y 71 web, diff check y builds pasan.
  Persiste el aviso conocido de bundle; no hay cambios de API o base de datos.

## Transiciones de carga del contenido central (2026-10-08)

- El propietario confirma que el parpadeo afecta al contenido central. Reproducción
  determinista en Fleet: la lista desaparecía al paginar mientras la respuesta
  quedaba pendiente. La prueba falló antes del cambio y pasa después.
- Fleet y la paginación de Compliance conservan los resultados visibles con
  `Updating…`, `aria-busy` y botones de página bloqueados. Son resultados anteriores
  identificados por su página, hasta que termina la consulta. Compliance reemplaza
  la carga al cambiar filtros para no etiquetar resultados previos con filtros nuevos.
- Un cambio de sesión no conserva resultados en esas cargas. Los errores siguen
  reemplazando el contenido, incluidos 401/403; respuestas abortadas se descartan
  después de obtener el token o la respuesta. No se añade caché ni dependencia.
- La carga inicial de Vessel conserva la estructura del encabezado. Compliance
  reserva columnas para entrada e historial, con placeholders según acceso de escritura.
  Primera entrada y cambios de filtros siguen consultando la API. No se afirma que
  desaparezcan todos los saltos; falta comprobar las transiciones renderizadas.
- Formato, lint, tipos, 87 pruebas API y 71 web, convenciones y builds pasan.
  Persiste el aviso conocido de bundle. Sin cambios de API, autorización o esquema;
  no se repiten suites de base de datos para estos cambios exclusivamente frontend.

## Legibilidad de planes y encabezados (2026-10-08)

- Capturas aportadas por el propietario muestran Support con Safety cubierta,
  Deck con aviso de cobertura próxima a terminar y rechazo independiente por
  solapamiento. También muestran un plan Support creado. Son evidencia parcial
  de QA manual; no completan el resto de la checklist de #5.
- Se da a la evaluación un resumen con símbolo, borde y fondo según estado,
  etiquetas por requisito y separación entre contexto, explicaciones y enlace.
  Los tokens de éxito, advertencia y error tienen variantes legibles en modo oscuro.
- Los planes separan función, fechas, estado y acciones; la introducción y el
  formulario tienen espacio propio sin heredar el margen cero de Activity.
- Los encabezados aprovechan el ancho disponible junto a sus acciones, sin
  límites por caracteres que provoquen saltos de línea prematuros; nombres largos
  pueden partirse y el apilado móvil existente se conserva.
- Sin cambios en evaluación, autorización ni validación de solapamientos.
  Formato, lint, typecheck, 87 pruebas API y 70 web, diff check y builds pasan;
  continúa el aviso conocido de tamaño de bundle. Sin cambios de esquema o API.
  Verificación visual posterior al cambio y teclado aún pendientes: la sesión
  no tiene navegador disponible. #5 sigue abierto.

## Ajuste de ancho y QA pendiente de #5 (2026-10-08)

- La shell usa todo el ancho de la columna principal: se retira el límite de
  `90rem`, que dejaba espacio vacío a la derecha en pantallas grandes, y se permite
  encoger el contenido de la cuadrícula. Los límites de lectura internos se conservan.
- Inventario de navegador de esta sesión: sin superficies disponibles. El ajuste
  requiere verificación renderizada; no se cierra #5 ni se inicia #6 todavía.
- Verificación del ajuste: formato, lint, typecheck, 87 pruebas API y 70 web,
  y builds API/web pasan. Persiste el aviso conocido de bundle mayor de 500 kB.
  No hay cambios de API, esquema ni migraciones; las suites HTTP/PostgreSQL
  y gates de base de datos de #5 conservan la evidencia registrada abajo.
- Prueba manual desde Fleet → Vessel Workspace → formulario de planes, como Manager:
  - Evaluar Deck (Safety + Deck) y Support (Safety), con cobertura completa,
    sin evidencia y con un hueco dentro del periodo. Revisar explicaciones y enlace al perfil.
  - Probar una renovación consecutiva y un hueco de un día; márgenes de aviso
    de 0/30/31 días después del fin del plan y un plan de un solo día.
  - Cambiar perfil, función o fechas después de evaluar y durante una respuesta
    lenta: el resultado anterior debe desaparecer y no reaparecer como actual.
  - Guardar planes válidos sin evaluar, con faltantes, durante la consulta y tras
    un fallo de evaluación; usar periodos sin solapamientos. Confirmar un solo plan
    y evento de creación. Evaluar por sí solo no crea registros ni Activity.
  - Bloquear solo la lectura `requirement-evaluation` desde DevTools: conservar
    el borrador, mostrar indisponibilidad y recuperar con `Retry evaluation`.
  - Confirmar que Auditor consulta perfiles/historial sin controles de escritura;
    la evaluación está autorizada por API, pero el formulario es exclusivo del Manager.
  - Revisar Overview y Vessel Workspace a 320/375/768/1024/1440/1920 px, teclado,
    foco visible, movimiento reducido, ausencia de desbordamiento y errores de consola.

## Evaluación de borradores — ticket #5 (2026-10-08)

- Implementada la consulta informativa dentro del formulario de planes existente:
  acción explícita, resultado por requisito, primer hueco, fin de cobertura continua,
  enlace al perfil y contexto de consulta. No certifica aptitud ni impide guardar.
- Crew evalúa intervalos completos con años 0001–9999, sin recorrer cada día:
  unión de vigencias del mismo perfil/tipo solapadas, anidadas o consecutivas;
  requisitos fijos demo y avisos entre 0 y 30 días después del fin del plan.
  Se consideran renovaciones fuera de la primera página de historial.
- API versionada y documentada en OpenAPI; Manager/Auditor leen con `crew:read`
  más `fleet:read`. Se verifican ausencia de autenticación, usuario inactivo,
  cada permiso ausente y roles ajenos. No hay nuevas tablas, migraciones,
  dependencias, servicios ni escrituras o eventos de auditoría por evaluación.
- La UI invalida el resultado al cambiar perfil, función, fechas o Vessel,
  guardar/resetear y salir. Aborta lecturas obsoletas; conserva borradores ante
  fallos y referencias de error, ofrece reintento solo de lectura y permite guardar
  sin evaluar, durante la consulta, con faltantes o después de un fallo.
- TDD en las fronteras acordadas: HTTP con PostgreSQL real, interacción React y
  casos temporales suplementarios. Gates: 87 API y 70 web unitarias/componentes,
  57 HTTP y 74 PostgreSQL; formato, lint, typecheck, convenciones, Prisma
  validate/diff, configuración redactada y builds pasan. Diez migraciones al día;
  no se aplica DDL. `npm audit --audit-level=high`: cero vulnerabilidades.
- Las 14 tablas, incluido el registro de migraciones, conservan cantidades y
  SHA-256 después de las suites. Fixtures sintéticos aislados por IDs y correlation
  IDs propios; se limpian también las cualificaciones creadas por este fixture.
- El build mantiene el aviso de bundle mayor de 500 kB: aproximadamente 694 kB
  minificado y 190 kB gzip. No se amplía el alcance con optimización general.
- Revisión `code-review` contra `677b2affc6bcfdba05046c4ee460722440c983d8`
  confirmada por el propietario, con ejes Standards y Spec independientes.
  Standards detectó el contrato web escrito a mano sin validación OpenAPI. Se
  demostró el fallo de su comprobación, se generó el tipo desde el esquema real y
  se verifica su sincronización en cada suite PostgreSQL sin regenerarlo. No hay
  imports de DTOs del backend en web ni nuevas dependencias. Segunda revisión:
  Standards y Spec con cero hallazgos pendientes.
- QA visual, teclado y anchos 320–375/768/1024/1440 px pendiente: la sesión
  no expone navegadores y el navegador integrado no está disponible. El propietario
  indica que habilitará uno; las comprobaciones finales de inventario y apertura
  de Chrome/integrado siguen sin exponer acceso. Axe y estados/races tienen cobertura automatizada;
  no se atribuye esa evidencia como verificación visual renderizada.
- Implementación y evidencia conservadas en commit local; sin push, PR ni cambios a issues.
  #5 permanece abierto hasta completar la verificación; #6 depende de su cierre.
  Fase 3 continúa abierta y composición no se implementa en este incremento.

## Estado verificable

- Fase 0 está completa y este directorio es el workspace canónico.
- El trabajo local de Fleet para Fase 1 está completo: acceso protegido, registro,
  listado, detalle, edición, actividad sanitizada, autorización negativa y
  recuperación de errores funcionan contra PostgreSQL real.
- Auth0 está seleccionado por ADR-0004 y el flujo real local fue verificado con
  API, SPA y dos cuentas sintéticas configuradas por el propietario. No se guardó
  ningún secreto ni credencial en el repositorio.
- Render está seleccionado por ADR-0005 y su Blueprint está preparado, pero no se
  creó servicio, base, dominio ni despliegue. El workflow de GitHub Actions tampoco
  se ha ejecutado en infraestructura hospedada.
- Fase 1 permanece abierta hasta verificar CI desde un checkout limpio y el flujo
  público con OIDC, HTTPS y PostgreSQL administrado.
- Fase 2 está verificada localmente con el alcance reducido de ADR-0007:
  certificados, estados, cola, dashboard y notificaciones. Los adjuntos se retiraron
  el 2026-10-06; no hay uploads, downloads, storage, scanner ni limpieza documental.
- Fase 3 tiene perfiles, cualificaciones y planes sintéticos con cancelación:
  UI, API, permisos Crew/Fleet, PostgreSQL y auditoría atómica. La evaluación demo
  del borrador está aceptada (#5); la composición está implementada y probada (#6),
  pendiente de los checks renderizados propios del nuevo flujo.
  No representa aptitud real ni embarque.

## Cierre de Fase 3 — especificación y tickets publicados (2026-10-08)

- Entrevista `grill-with-docs` para los dos resultados pendientes: evaluación demo
  de requisitos y composición planificada por embarcación. Alcance completo
  confirmado por el propietario. Especificación y tickets publicados; no hay
  implementación nueva para este incremento y Fase 3 permanece abierta.
- Primera ronda aprobada por el propietario: requisitos fijos y originales de la
  demo. Cubierta (`DEMO_DECK`) requiere las cualificaciones Seguridad y Cubierta;
  Apoyo (`DEMO_SUPPORT`) requiere Seguridad. Sin catálogo configurable ni reglas
  reglamentarias reales.
- La evaluación abarca todo el periodo planificado, incluidos inicio y fin, y es
  informativa: no impide crear planes ni introduce aprobaciones u overrides.
  Permanecen las validaciones existentes de fechas y solapamientos.
- La composición se consultará dentro de Vessel Workspace, por Operations Manager
  y Auditor, sin dashboard global ni nueva navegación primaria.
- Se incorpora `CrewRequirementEvaluation` al glosario para distinguir esta
  evaluación de una declaración de aptitud real.
- Segunda ronda aprobada: varios registros del mismo tipo pueden cubrir juntos el
  periodo, siempre que sus vigencias se solapen o sean consecutivas sin huecos.
  Un registro hasta el día 15 y otro desde el 16 mantienen cobertura; comenzar
  el 17 deja el día 16 sin cubrir. Tipos distintos no se sustituyen entre sí.
- La evaluación se recalcula al consultar con las cualificaciones registradas en
  ese momento. Una renovación puede cambiar el resultado de una consulta posterior,
  sin modificar el plan ni guardar una supuesta aprobación histórica.
- Composición para una fecha de calendario seleccionada, inicialmente hoy en UTC:
  incluye planes cuyo periodo contiene ese día y excluye cancelados. Admite fechas
  pasadas y futuras; se incorpora `CrewComposition` al glosario sin afirmar presencia
  real a bordo.
- Antes de guardar, acción explícita para evaluar requisitos cuando perfil, función
  y fechas estén completos y válidos. Es una consulta sin escrituras; cambiar esos
  datos invalida el resultado anterior. Si falla, permite reintentar y no impide
  guardar el plan bajo sus validaciones existentes.
- Tercera ronda aprobada: tres resultados informativos, cobertura incompleta,
  cobertura con aviso y cobertura sin aviso. El aviso corresponde a una cobertura
  continua que termina entre 0 y 30 días después del fin del plan, ambos incluidos.
  Se consideran las renovaciones consecutivas; el vencimiento de un registro no
  genera aviso si otro mantiene la cobertura más allá de ese margen.
- Explicación por requisito, con el primer intervalo de fechas sin cubrir cuando
  exista. Se distingue ausencia de registros del tipo requerido de registros con
  cobertura incompleta. Enlace al perfil para consultar o registrar cualificaciones,
  respetando los permisos existentes.
- En composición, la fecha seleccionada determina qué planes aparecen, pero los
  requisitos de cada persona se evalúan para todo el periodo de su plan, no solo
  para ese día. Un requisito cubierto hoy puede dejar un faltante al final del plan.
- Consulta mínima con filtros de fecha y función, conservados en la URL, y páginas
  de 20 registros. Historial existente separado; sin buscador, gráficos ni contadores
  adicionales.
- Un fallo de consulta se muestra como evaluación no disponible con reintento,
  nunca como ausencia de problemas. Los resultados de datos anteriores no se
  presentan como válidos para entradas nuevas. Actualización al consultar y después
  de cambios realizados en esa vista, sin actualización automática periódica.
- Si falla una consulta posterior a guardar o cancelar, se conserva la confirmación
  del cambio y se reintenta únicamente la lectura, no la escritura.
- Las tres rondas de decisiones están resueltas y el resumen completo está
  confirmado. El propietario invoca `to-spec` y `to-tickets`; aún no se implementa
  el cierre.
- Pruebas confirmadas para este incremento: API HTTP con PostgreSQL real como
  frontera principal, complementada por interacción React y casos temporales de
  cobertura. Se reutilizan las pruebas existentes sin acoplarse a métodos privados.
- Especificación canónica publicada con `to-spec` y verificada contra el texto
  completo: [issue #4](https://github.com/EPraz/keelwatch/issues/4),
  `[Spec] Phase 3 closure: CrewRequirementEvaluation and CrewComposition`, abierta
  con `ready-for-agent`. Contiene 50 historias, decisiones, pruebas y exclusiones.
  No se modifica ni cierra ninguno de los issues previos #1, #2 o #3.
- División y dependencia aprobadas por el propietario para `to-tickets`. Publicados
  y verificados dos cortes verticales con `ready-for-agent`:
  [#5](https://github.com/EPraz/keelwatch/issues/5), evaluar requisitos de un borrador
  desde el formulario existente, y [#6](https://github.com/EPraz/keelwatch/issues/6),
  consultar composición por fecha/función con la misma evaluación.
- Ambos son sub-issues nativos de #4. #6 tiene dependencia nativa de #5, aún abierto;
  #5 no tiene bloqueadores y parte de la base local de asignaciones ya verificada.
  El cuerpo y estado abierto de la especificación padre permanecen intactos.
- Próximo resultado vertical: implementar #5 y verificar sus criterios antes de
  desbloquear #6. No se inicia implementación, se asignan tickets ni se cierran
  issues en este paso de planificación.
- Verificación de esta planificación: formato de los Markdown modificados y cuerpos
  de publicación, `git diff --check`, y lectura de #4 para comprobar contenido y
  etiqueta; lectura de #5/#6 para comprobar cuerpos completos, etiquetas, sub-issues
  y dependencia. No se ejecutan pruebas de aplicación ni migraciones porque este
  trabajo solo modifica documentación y publica la especificación y sus tickets.

## Asignaciones — implementación y verificación local (2026-10-08)

- Primera ronda aprobada por el propietario: una asignación representa
  planificación, no un embarque real. Se recoge el término `CrewAssignment` en
  [`GLOSSARY.md`](../GLOSSARY.md), separado de las cuentas y sus roles de acceso.
- Incremento implementado: creación y consulta de asignaciones, prevención de
  solapamientos y auditoría. La evaluación de cualificaciones permanece en el
  siguiente incremento de Fase 3; no se elimina de la hoja de ruta.
- Fechas de calendario sin horas ni turnos; los estados temporales se evalúan por
  día UTC. Un tripulante no puede tener asignaciones simultáneas en toda la flota,
  aunque cambien la función o la embarcación.
- Segunda ronda aprobada: inicio y fin obligatorios e inclusivos, periodos de un
  día y registro de periodos pasados, presentes y futuros. Si una asignación acaba
  el 15, la siguiente puede empezar el 16. Funciones cerradas: Cubierta — demo y
  Apoyo — demo, distintas de los roles de acceso.
- El alcance se amplía explícitamente con cancelación auditada para corregir
  errores, sin edición ni borrado. Creación y consulta desde Vessel Workspace,
  seleccionando un perfil Crew existente, sin nueva navegación primaria.
- Operations Manager escribe y Auditor consulta; autorización en servidor y sin
  roles adicionales. Las reglas existentes de Fleet/Crew siguen siendo la base.
- Tercera ronda aprobada: cancelar anula toda la planificación y libera su periodo,
  conservando registro y fechas originales. No equivale a finalizar un embarque.
  Motivo obligatorio de catálogo cerrado: Registro incorrecto o Cambio de
  planificación; sin texto libre.
- Consulta mínima: historial paginado por embarcación con perfil, función, fechas
  y estado, incluidas canceladas. Sin dashboard de composición ni evaluación de
  riesgos en este incremento.
- Cuarta ronda aprobada: se pueden cancelar asignaciones futuras, vigentes y
  finalizadas. No hay reactivación: recuperar la planificación requiere un nuevo
  registro y nuevas validaciones de solapamiento.
- Repetir una cancelación con el mismo motivo devuelve el resultado existente,
  sin cambiar actor, fecha o motivo ni duplicar auditoría. Un motivo distinto para
  una asignación ya cancelada se rechaza.
- Selector de perfiles paginado, con nombre y referencia; reutiliza el listado
  Crew existente. Sin descargar todo el registro, búsqueda ni autocompletado.
- Las cuatro rondas están resueltas; el propietario confirma el alcance resumido
  al invocar `to-spec` y después confirma las pruebas: HTTP con PostgreSQL real,
  complementado por interacción de la interfaz. Se reutilizan patrones existentes
  de Fleet/Crew, sin infraestructura adicional ni acoplamiento a métodos privados.
- Especificación canónica publicada y verificada: [issue #1](https://github.com/EPraz/keelwatch/issues/1),
  `[Spec] Phase 3: CrewAssignment planning and audited cancellation`, abierta con
  `ready-for-agent`. Contiene 38 historias, decisiones, pruebas y exclusiones.
- Tickets aprobados, publicados y verificados: [#2](https://github.com/EPraz/keelwatch/issues/2)
  crear/consultar planes y [#3](https://github.com/EPraz/keelwatch/issues/3)
  cancelar/reutilizar periodos. Ambos son sub-issues de #1; #3 tiene dependencia
  nativa de #2. La especificación padre permanece abierta y sin modificaciones.
- `implement` iniciado con TDD en HTTP/PostgreSQL e interacción React. Referencia
  de revisión aprobada: `b0c892ee03f4952c98ff68801698d3907ab6d65d`, en `master`.
- Migración aditiva de asignaciones aplicada sin reset. Las cantidades y huellas
  SHA-256 de las 12 tablas previas permanecen idénticas después de la migración y
  del primer ensayo HTTP. Los fixtures de prueba se eliminan por IDs propios.
- Implementados alta, historial de 20 planes y cancelación desde Vessel Workspace,
  sin nueva navegación. Reutiliza Crew y sus permisos; requisitos no evaluados se
  explican junto al flujo. Los periodos se serializan por perfil, entre toda la flota.
- Segunda migración aditiva de cancelación aplicada: diez migraciones al día,
  sin reset ni borrado de registros existentes. Constraints de fechas y metadatos
  completos; los 12 conjuntos de datos previos conservan cantidades y SHA-256.
  Para comparar auditoría se excluyen únicamente los dos nuevos tipos de evento.
- QA viva Manager: alta de Jordan Vale en MV Meridian del 2040-02-01 al 15,
  cancelación por cambio de planificación y Activity actualizado. Se conserva ese
  único plan sintético cancelado y sus dos eventos; no se modifica el perfil ni Vessel.
  Auditor ve historial/motivo sin controles de escritura. Verificación a 320, 375,
  768, 1024 y 1440 px sin overflow global; se corrige el mínimo del documento que
  ignoraba el ancho consumido por la scrollbar a 320 px.
- Teclado: fechas, selección, validación enfocada y retorno al trigger al conservar
  un plan; foco visible y política global de reduced-motion reutilizados.
  No se afirma emulación del sistema operativo. Sin errores nuevos de consola.
- TDD: conflictos conservan campos, pending evita duplicados, errores incluyen
  referencia, éxito confirmado permanece si falla el refresco de historial o Activity.
  Pruebas reales de concurrencia, retries de cancelación y rollback de auditoría.
- Gates locales: 130 unitarias/componentes (69 API, 61 web), 57 HTTP y 51
  PostgreSQL (28 nuevas). Formato, lint, typecheck, audit de convenciones, Prisma
  validate/diff y builds pasan. Vite mantiene el aviso de chunk mayor de 500 kB;
  no se oculta ni se amplía este incremento con optimización general.
- Exclusión de `.agents/skills/` del formato aprobada por el propietario para
  conservar intactas las skills del proveedor. No se cambian dependencias ni `.env`.
- Revisión independiente `code-review` contra la referencia aprobada: Spec sin
  hallazgos; Standards detectó una colisión aleatoria posible en fixtures. Se
  reprodujo un `409` con una referencia propia ocupada y se corrigió mediante
  selección comprobada y acotada (20 intentos), sin reemplazar registros previos.
  La prueba de regresión pasa para referencias de Vessel y CrewMember.
- Commit de implementación local `5296522` en `master`; sin push ni PR. Las issues
  #2/#3 quedan abiertas hasta publicar la entrega; #1 permanece intacta. Configuración
  redactada consistente y `npm audit --audit-level=high` sin vulnerabilidades.
- Próximo resultado: definir la evaluación demo de requisitos antes de implementar;
  composición/riesgos de tripulación siguen posteriores. Fase 3 no está completa.

## Configuración local de skills de ingeniería (2026-10-08)

- Configuración aprobada: GitHub Issues en `EPraz/keelwatch`, las cinco etiquetas
  predeterminadas de triage y un único contexto de dominio. `AGENTS.md` remite a
  los archivos de `docs/agents/`; los ADRs conservan su ubicación canónica.
- No se crea un glosario vacío ni se modifica la aplicación. Los cambios previos
  de asignaciones permanecen como borrador sin verificar; Fase 3 sigue abierta.
- CLI `gh` 2.102.0 instalada, sesión autenticada y acceso al repositorio verificados.
  Se crearon `needs-triage`, `needs-info`, `ready-for-agent` y `ready-for-human`;
  `wontfix` ya existía y se conserva sin cambios. Una segunda consulta confirma las
  cinco etiquetas. El setup no creó issues ni PRs remotos.
- La comprobación inicial dentro del aislamiento no pudo conectar con GitHub;
  con acceso de red autorizado la sesión y las operaciones se verificaron.
- La regla existente `agents*` de `.gitignore` excluye `AGENTS.md` y `docs/agents/`;
  se conserva y esta configuración queda local, sin incorporarse al repositorio.
- Formato verificado explícitamente para los cinco documentos, incluidos los
  ignorados por Git. No se ejecutan gates de aplicación por este cambio documental.

## Segundo incremento de Fase 3 — cualificaciones demo (2026-10-06)

- Desde el nombre del perfil se abre `/app/crew/:crewMemberId`. Manager registra
  un tipo demo, referencia `KW-Q-######` y fechas; Auditor consulta. El servidor
  aplica los permisos Crew existentes, valida calendario y orden de fechas,
  rechaza campos ajenos y mantiene referencias únicas por perfil.
- Vigencia derivada por día UTC: futura, vencida, próxima a vencer (0–30 días
  inclusive) o vigente. Cada resultado incluye fecha de evaluación y motivo.
  Los dos tipos son sintéticos y no acreditan aptitud legal, médica u operacional.
- La migración aditiva `20261006010000_crew_qualifications` está aplicada; ocho
  migraciones al día, sin reset, drop ni truncate. Registro y evento
  `CREW_QUALIFICATION_RECORDED` comparten una transacción. Renovaciones crean otra
  referencia; edición, borrado, archivos y servicios externos quedan fuera.
- Antes de la QA visual, las nueve tablas previas conservaron sus filas completas
  y hashes SHA-256. La QA añadió solamente `KW-Q-000001` al perfil Jordan Vale
  (2026-01-01 a 2027-01-01) y su evento; no cambió datos existentes.
- QA viva: entrada desde Crew, vacío Auditor, validación con foco, fechas con
  teclado, guardado Manager, aviso de éxito, formulario reiniciado y lectura
  posterior Auditor sin controles de escritura. Verificación a 375, 768, 1024
  y 1440 px sin overflow horizontal; estilos reutilizan tokens y foco existentes.
  Sin errores nuevos de consola. Reduced-motion reutiliza la política global;
  no se afirma emulación del sistema operativo.
- Cobertura automatizada de loading, vacío, paginación, recuperación de red,
  403/404, duplicados, pending, axe, fechas límite y permisos negativos. PostgreSQL
  comprueba concurrencia, constraints y rollback si falla auditoría. La limpieza
  está limitada a fixtures propios, también si falla su preparación.
- Gates: 114 pruebas unitarias/de componente (63 API, 51 web), 57 HTTP y 23
  PostgreSQL; formato, lint, typecheck, convenciones, Prisma/DDL, estado de
  migraciones, entorno de ejemplo, preflight OIDC y builds. La revisión corrigió
  la inferencia de refs del formulario y añadió rechazo explícito del año cero.
- Siguiente resultado vertical: asignaciones por periodo y rol con prevención
  de solapamientos. Antes de implementarlo, mantener reglas mínimas y explícitas
  de demo; sin nuevas cuentas, servicios, costes ni cargas de archivos.

## Recorte aprobado — demo sin adjuntos (2026-10-06)

- [ADR-0007](./flagship/architecture/decisions/0007-disable-file-attachments-in-portfolio-demo.md)
  sustituye ADR-0006. Se retiran UI, rutas, puertos/adapters, jobs y configuración
  de adjuntos, SDK Supabase y scanner real/simulado. No hay toggle de reactivación.
- El aviso de UI explica el límite. Crear, editar, archivar y consultar registros
  de certificados, notificaciones, Fleet, Crew y RBAC siguen activos.
- No se borraron tablas, registros, migraciones aplicadas ni archivos históricos.
  La comparación SHA-256 de filas completas antes/después de las pruebas confirmó
  igualdad en usuarios (5), roles (2), barcos (3), certificados (2), adjuntos
  históricos (1), eventos (13), notificaciones (4), runs (3) y perfiles Crew (1).
- Gates al cierre del recorte: 93 pruebas unitarias/de componente (50 API, 43 web), 43 HTTP y
  19 PostgreSQL. Las rutas antiguas devuelven 404 para visitante, Manager, Auditor
  e inactivo; OpenAPI no anuncia adjuntos ni multipart. Producción valida sin
  configuración de storage/scanner, conservando OIDC, Prisma y HTTPS obligatorios.
- Formato, lint, typecheck, convenciones, 15 variables de ejemplo, preflight OIDC,
  Prisma, revisión de DDL y builds pasan. Las siete migraciones siguen aplicadas;
  este recorte no necesita DDL. No hubo reset, drop ni despliegue externo.
- La primera ejecución aislada de pruebas falló por temporales y localhost
  restringidos; fuera del aislamiento pasan. La prueba multipart usa el fixture
  en memoria para evitar la carrera entre respuesta 404 inmediata y stream de
  archivo del cliente. El servidor de desarrollo se reinició tras quitar tipos
  de una dependencia que el watcher conservaba en memoria.
- Revisión viva: aviso legible, historial sin enlaces y cero selectores de archivos
  para ambos roles; Auditor a 375/768/1024/1440 px sin overflow, Manager a 1024 px
  con navegación por teclado y foco visible. Compliance conserva expiry check,
  sin file check; Crew conserva su perfil. Loading/error/retry se observaron al
  reiniciar API; validación, vacío, forbidden, pending y CRUD tienen regresión
  automatizada. Reduced-motion mantiene la política global, sin emulación de SO.
  La consola final no presenta warnings ni errores; el viewport temporal se restauró.
- La auditoría detectó después una vulnerabilidad de desarrollo en shell-quote
  1.9.0. Override acotado de concurrently a shell-quote 1.11.0, sin cambio mayor:
  [GHSA-pqg4-j6r4-53mv](https://github.com/advisories/GHSA-pqg4-j6r4-53mv).
  Se verificó el runner; `npm audit --audit-level=high` reporta 0 vulnerabilidades.
- Regla previa a futuros incrementos: demostrar valor para portafolio, versión
  mínima, esfuerzo, coste y riesgo antes de construir. Consultar servicios o
  infraestructura adicionales, incluso si comienzan simulados. La siguiente
  capacidad no se inicia automáticamente como parte de este recorte.

## Evidencia del incremento

| Área         | Evidencia                                                                                                                                                                            |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Web          | React protegido con lista adaptable, alta, detalle, edición, actividad, estados loading/empty/error/not-found/conflict/forbidden y recuperación.                                     |
| API          | NestJS versionado con RBAC deny-by-default, DTOs, errores estables, correlation ID y endpoints Fleet de lectura/escritura.                                                           |
| Persistencia | Migraciones Prisma para identidad, `Vessel` y `AuditEvent`; altas y ediciones son transacciones atómicas y la unicidad está protegida por PostgreSQL.                                |
| Autorización | Operations Manager escribe; Auditor solo lee. Un POST con el token OIDC real del Auditor devolvió `403` sin cambiar embarcaciones ni auditoría.                                      |
| Actividad    | `VESSEL_CREATED` y `VESSEL_UPDATED` exponen actor, acción, recurso, tiempo y campos cambiados sin token, email ni payload sensible.                                                  |
| Interfaz     | Revisión renderizada a 1440×900, 768×1024 y 375×812 sin overflow horizontal; lista, alta, detalle, edición y sus estados adversos fueron recorridos.                                 |
| Operación    | Liveness/readiness, logs estructurados, migración reproducible, seed sintético, Blueprint de Render y runbook de despliegue.                                                         |
| OIDC local   | Auth0 Authorization Code con PKCE resolvió ambos `sub` contra PostgreSQL; login, callback limpio, permisos por rol, logout y errores `401/403` funcionan.                            |
| Compliance   | Manager registra, corrige y archiva evidencia; ambos roles consultan cola, dashboard y alertas; estado, razón, `asOf`, conteos, historial y Activity se recalculan desde PostgreSQL. |
| Jobs         | Un runner acotado persiste runs, serializa ejecuciones, reconcilia condiciones y expone fallo estable; constraints parciales impiden run/alerta activos duplicados.                  |

## Evidencia Auth0 local

El 2026-10-03 se verificó el tenant sintético sin imprimir tokens, cookies,
códigos, subjects ni secretos:

- `/api/v1/access/me` resolvió a Morgan Reed como `OPERATIONS_MANAGER` con
  `fleet:read`, `fleet:write` y `activity:read`;
- el manager listó, abrió, registró y editó `KW-991003`; cada escritura produjo
  exactamente un evento (`VESSEL_CREATED` y `VESSEL_UPDATED`) y correlation IDs
  distintos;
- `/api/v1/access/me` resolvió a Avery Chen como `AUDITOR` con solo `fleet:read`
  y `activity:read`; Fleet y Activity fueron legibles y los controles de escritura
  no aparecieron;
- una petición de alta enviada por el transporte autenticado normal del frontend
  con esa sesión Auditor devolvió `403`; la base permaneció en tres embarcaciones y
  cinco eventos, sin crear `KW-991004`;
- un bearer opaco inválido devolvió `401 INVALID_ACCESS_TOKEN` con mensaje seguro
  y correlation ID, y una prueba RS256 con JWKS efímero confirmó el mismo contrato
  para un token expirado;
- los logs observados contienen método, path, status, duración, correlation ID y,
  cuando aplica, ID interno del actor; no contienen authorization headers, tokens,
  emails, subjects ni payloads.

La API Auth0 usa **Per-app authorization** para acceso delegado por usuario y por
cliente. La SPA Keelwatch tiene un grant explícito de acceso de usuario; las apps
de terceros quedan sin autorización por defecto. Los roles de negocio permanecen
en Keelwatch, no en Auth0.

## PostgreSQL local

Las migraciones `20261002211320_register_vessel`,
`20261003000000_certificate_compliance` y
`20261004000000_certificate_lifecycle`, más
`20261004010000_compliance_notification_jobs`, fueron revisadas y aplicadas sobre
la base local existente sin reset, drop ni truncate. El seed idempotente conserva
datos y añade por upsert únicamente identidades y el catálogo sintético requerido.
La sexta migración, `20261005000000_certificate_document_evidence`, está aplicada.
La QA de documentos conservó cinco usuarios, dos roles y tres embarcaciones, y
añadió un certificado demo archivado, su documento aceptado y cuatro eventos.
La evidencia histórica `DEMO-DOC-QA-20261005` y su fixture se conservan sin
servirse ni eliminarse. El antiguo plazo de retención dejó de ser operativo con
ADR-0007; no existe borrado automático.

Se detectó que la antigua prueba PostgreSQL del job reconciliaba la watch global:
había actualizado fechas y resuelto una condición retenida. Ahora ejecuta las dos
reconciliaciones en una transacción revertida y compara todas las filas antes y
después. Las demás pruebas limpian solo sus propios fixtures. Una ejecución normal
del job local el 2026-10-06 restauró la watch al estado actual: una condición nueva,
dos sin cambios, cero resueltas. Se conserva ese run; no se reescribió el historial.
Docker sigue siendo opcional.

## Gates históricos del ensayo de adjuntos (antes del recorte)

Estos resultados pertenecen al incremento anterior; no son el conteo vigente:

- formato, lint y typecheck;
- 104 pruebas unitarias/de componente (63 API y 41 web), incluyendo validación,
  firmas y expiración de enlaces, scanner, adapters y estados accesibles;
- 37 pruebas HTTP, con autorización negativa, límites de archivo, cuarentena,
  descarga y reintento inmediato de limpieza rechazada;
- 20 pruebas PostgreSQL, con constraints, auditoría atómica, rollback y prueba de
  que la reconciliación idempotente no altera las notificaciones retenidas;
- ejemplo de entorno con 24 variables, preflight OIDC redactado y convenciones;
- Prisma validado, DDL revisado y seis migraciones aplicadas;
- builds de producción de API y web;
- `npm audit --audit-level=high`: 0 vulnerabilidades tras actualizar únicamente
  source-map-js 1.2.1 a 1.2.2 por GHSA-68fv-2mgg-jv7q.

El workflow equivalente está definido en `.github/workflows/quality.yml`, pero no
se atribuye un resultado remoto hasta que exista un repositorio publicado.

## Revisión de experiencia

La revisión viva cubrió manager y auditor, navegación por teclado, foco de errores,
anuncios accesibles, singular/plural, lista vacía, carga, caída temporal de API,
reintento, conflicto conservando valores, not-found y detalle adaptable. El flujo de
Compliance se recorrió a 1440×900, 768×1024 y 375×812 sin overflow horizontal: alta,
recalculo a `EXPIRING_SOON`, edición, confirmación y archivado lógico, historial y
Activity para Manager, además del estado read-only para Auditor. La consola terminó
sin warnings ni errores.

La cola transversal se recorrió como Auditor con Auth0 real y como Manager con el
adapter local de desarrollo. Se verificaron conteos trazables, búsqueda y estado
combinados en query parameters, resultado vacío explicado, drill-down y consola
limpia. Un overflow de 15 px causado por la tercera entrada de navegación fue
corregido; la revisión final a 1280 px, 768×1024 y 375×812 no presenta overflow.

Overview se verificó con Manager y Auditor sobre los datos PostgreSQL retenidos:
los tres riesgos enlazan a sus filtros, las próximas acciones abren el Vessel
Workspace y el estado de fallo conserva reintento. La versión móvil mantiene la
jerarquía sin overflow y la consola permanece limpia.

La watch se verificó con ambos roles. Manager ejecutó un primer check que creó tres
alertas y un segundo que informó `0 new`, `3 unchanged`, `0 resolved`; Auditor vio
las mismas tres condiciones sin botón de ejecución. El layout móvil mantuvo
`scrollWidth == clientWidth` a 375×812 y la consola terminó limpia.

Histórico del ensayo retirado: Documentos se verificó con Manager y Auditor a 375, 768, 1024 y 1440 px sin
overflow horizontal, foco de teclado visible y política CSS de reduced-motion
inspeccionada (sin emulación específica). Se corrigió el contraste del documento
dentro de certificados archivados. Upload multipart y descarga real se probaron
por terminal con identidades locales; el navegador comprobó estado, historial,
retención y ausencia de acciones de escritura para Auditor. Pendiente, rechazado
y retry están cubiertos por pruebas de componente/HTTP, no todos por QA visual viva.
Después de reiniciar los servidores no se observaron nuevos errores de consola.
El check local de archivos informó 0 pendientes, 0 eliminados y 0 huérfanos.

ADR-0006 y threat model fueron aceptados para ese ensayo y están sustituidos por
ADR-0007. Esta evidencia histórica no representa funciones activas. El adapter
Supabase y el protocolo ClamAV tienen pruebas simuladas; no equivalen a probar
un bucket real o un antivirus operativo. No se creó cuenta, bucket, servicio,
suscripción ni gasto.

## Primer incremento de Fase 3 — perfiles Crew

- Manager registra un nombre sintético y una referencia única `KW-C-######`;
  Auditor consulta. Los permisos `crew:read` y `crew:write` se resuelven en servidor;
  Fleet write no concede Crew write, y Compliance Officer/Platform Administrator
  no reciben acceso Crew por defecto.
- El registro es global a la flota, accesible desde Vessel Workspace en `/app/crew`.
  No se añadió una entrada primaria, una asignación implícita ni controles inertes.
- La migración aditiva `20261006000000_crew_profiles` está aplicada sin reset y
  protege unicidad, normalización y longitud. Alta y `CREW_MEMBER_CREATED` son
  atómicos; el evento contiene referencia, no nombre ni datos personales.
- El registro no almacena contacto, documentos de identidad, salud, credenciales
  de acceso ni datos reales. CrewMember no es una cuenta User.
- La QA viva creó únicamente Jordan Vale / `KW-C-000001` y su evento. El segundo
  intento devolvió 409 y conservó valores; validación enfocó el resumen y el alta
  anunció éxito. Auditor no muestra formulario. Ambos roles fueron recorridos;
  Manager se revisó a 375/768/1024/1440 px sin overflow y con foco visible.
- Fallo de red/reintento, pending/doble envío, vacío, paginación, forbidden y axe
  tienen cobertura automatizada. Reduced-motion reutiliza la política CSS global;
  no se afirma emulación del sistema operativo.
- Gates del incremento: 110 pruebas unitarias/de componente (64 API, 46 web),
  46 HTTP y 24 PostgreSQL; formato, lint, typecheck, convenciones, Prisma y builds.
  Siete migraciones aplicadas. PostgreSQL prueba concurrencia, rollback de auditoría
  y constraints; las pruebas eliminan solo sus propios fixtures.
- Siguiente resultado vertical: registrar cualificaciones con fechas y consultar
  su vigencia por perfil. Después, asignaciones por periodo/rol con reglas temporales
  explícitas. No existe override ni evaluación normativa o médica.

## Gate externo pendiente

1. Publicar el repositorio/commit y obtener una ejecución verde de GitHub Actions
   desde un checkout limpio.
2. Añadir a la SPA Auth0 existente los callback/logout/origin HTTPS finales,
   conservar el grant explícito de acceso a la API y cargar en Render los dos
   subjects sintéticos ya verificados.
3. Aprobar el coste, importar `render.yaml` y cargar los valores secretos/públicos
   descritos en [`deployment.md`](./deployment.md).
4. Verificar en URLs públicas HTTPS, readiness, deep links, ambos roles, rechazo de
   escritura, correlation IDs y política de backups.

No se debe marcar Fase 1 como completa antes de esa evidencia. Esas puertas externas
no se atribuyen como resultados locales ni impiden continuar los incrementos
independientes de Fase 3 autorizados por el propietario.

## Riesgos residuales conocidos

- El bundle web principal es de aproximadamente 672 kB minificado (185 kB gzip) y
  activa el warning de 500 kB de Vite. No bloquea esta demo pequeña, pero conviene
  medir y dividir por rutas antes de ampliar módulos.
- El Blueprint coincide con el JSON Schema oficial de Render, pero la validación
  consciente del workspace y la importación final dependen del dashboard, el
  repositorio publicado y valores reales propiedad del usuario.
