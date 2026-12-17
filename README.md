[README.md](https://github.com/user-attachments/files/36482847/README.md)
# 🌱 Raíz Verde

**Plataforma orientativa de gestión y cumplimiento ambiental para empresas del Valle de Aburrá, Antioquia (Colombia).**

Raíz Verde busca facilitar el entendimiento y seguimiento de las responsabilidades ambientales de las empresas. A través de un diagnóstico inicial, la aplicación organiza obligaciones potencialmente aplicables según el perfil empresarial, permite llevar un control básico de su estado y ofrece orientación sobre normatividad y categorías de gestores ambientales.

> **Estado del proyecto:** MVP web en desarrollo. La aplicación es una herramienta informativa y de orientación; no constituye una certificación de cumplimiento ni reemplaza la asesoría jurídica, técnica o ambiental especializada.

## Acceso al proyecto

- **Aplicación web:** https://raiz-verde-app.vercel.app/
- **Repositorio:** https://github.com/LucasEmendoza/Raiz-verde-app

## Objetivo

Acercar la gestión ambiental al día a día de las empresas del Valle de Aburrá mediante una herramienta digital que reúna, en un mismo espacio, información empresarial, obligaciones ambientales de referencia, seguimiento y orientación para la gestión de residuos.

## Características principales

### 1. Diagnóstico ambiental empresarial

Formulario guiado para recopilar información básica de la organización:

- Razón social o nombre comercial y NIT opcional.
- Municipio dentro del Valle de Aburrá.
- Sector o actividad económica y referencia CIIU disponible en el catálogo.
- Tamaño de la empresa: micro, pequeña, mediana o grande.
- Número de empleados.
- Tipos de residuos y aspectos ambientales seleccionados.
- Condiciones específicas relacionadas con la generación de RESPEL y RCD.

La selección del sector puede precargar tipos de residuos habituales, que el usuario puede ajustar durante el diagnóstico.

### 2. Plan y matriz de obligaciones

A partir de los datos registrados y de las reglas incluidas en el proyecto, la aplicación construye una matriz orientativa que permite:

- Consultar obligaciones asociadas al perfil registrado.
- Revisar su descripción, fuente, frecuencia y prioridad.
- Clasificar el estado como **pendiente**, **en trámite** o **cumplido**.
- Consultar el avance del plan.
- Imprimir el plan como apoyo para el seguimiento interno.

La aplicabilidad de cada obligación depende de las características reales de la empresa y debe confirmarse en la fuente oficial correspondiente.

### 3. Consulta de normatividad ambiental

Catálogo de referencias normativas organizado para facilitar la consulta por tema y ámbito. Incluye enlaces a fuentes institucionales cuando están disponibles.

El catálogo es estático y se mantiene dentro del código del proyecto. Por ello, las fechas de vigencia, modificaciones, excepciones y condiciones de aplicación deben verificarse antes de tomar decisiones o declarar cumplimiento.

### 4. Orientación sobre gestores ambientales

Módulo que relaciona los residuos seleccionados en el diagnóstico con categorías de gestores y prestadores de servicios, por ejemplo:

- Gestión de residuos peligrosos (RESPEL).
- Gestión de residuos de construcción y demolición (RCD).
- Aprovechamiento de residuos y recicladores de oficio.
- Sistemas posconsumo y planes de responsabilidad extendida del productor (REP).
- Gestión de vertimientos y trampas de grasa.

La aplicación presenta información orientativa sobre requisitos y enlaces de consulta para apoyar la verificación del gestor. No implica que los prestadores listados estén contratados, vinculados o certificados por Raíz Verde.

### 5. Registro local de solicitudes de cotización

El usuario puede diligenciar una solicitud de cotización asociada a una categoría de gestor. En la versión actual, la solicitud se guarda únicamente en el almacenamiento local del navegador: **no se transmite al gestor ni a un servidor central**.

## Alcance actual del MVP

| Funcionalidad | Estado actual |
|---|---|
| Página de inicio y navegación | Implementada |
| Diagnóstico empresarial guiado | Implementado |
| Reglas locales para generar obligaciones orientativas | Implementadas |
| Seguimiento del estado de obligaciones | Implementado con persistencia local |
| Catálogo de normatividad | Implementado como contenido estático |
| Catálogo de categorías de gestores | Implementado como contenido estático |
| Formulario de solicitud de cotización | Implementado con registro local |
| Base de datos centralizada | No implementada |
| Registro de usuarios y autenticación | No implementados |
| Envío de solicitudes a gestores | No implementado |
| Actualización automática de normas | No implementada |

## Tecnologías

- **React 19** — construcción de la interfaz.
- **TypeScript** — tipado estático.
- **Vite 7** — servidor de desarrollo y empaquetado.
- **React Router 7** — navegación mediante `HashRouter`.
- **Tailwind CSS 3** — estilos y diseño adaptable.
- **Radix UI / componentes shadcn** — componentes de interfaz accesibles y reutilizables.
- **Lucide React** — iconografía.
- **vite-plugin-pwa** — configuración de capacidades de aplicación web progresiva (PWA).

## Arquitectura del proyecto

La aplicación es una SPA (Single Page Application) ejecutada en el navegador. La lógica de diagnóstico, los catálogos y la persistencia actual se encuentran en el frontend.

```text
src/
├── components/
│   ├── ui/                 # Componentes reutilizables de interfaz
│   └── Layout.tsx          # Estructura, navegación y elementos comunes
├── data/
│   ├── catalog.ts          # Sectores, municipios, residuos y reglas
│   ├── gestores.ts         # Categorías de gestores y criterios orientativos
│   ├── model.ts            # Tipos y modelos de datos
│   └── norms.ts            # Catálogo de referencias normativas
├── hooks/
│   └── use-mobile.ts       # Hook para comportamiento adaptable
├── lib/
│   ├── store.ts            # Estado y persistencia en localStorage
│   └── utils.ts            # Utilidades compartidas
├── pages/
│   ├── Home.tsx            # Página de inicio
│   ├── Diagnostico.tsx     # Formulario de diagnóstico
│   ├── MiPlan.tsx          # Matriz y seguimiento de obligaciones
│   ├── Normatividad.tsx    # Consulta normativa
│   └── Gestores.tsx        # Categorías de gestores y cotizaciones
├── App.tsx                 # Rutas principales
└── main.tsx                # Punto de entrada
```

## Requisitos

- Node.js 20 o superior.
- npm.
- Git (opcional, para clonar y versionar el repositorio).

## Instalación y ejecución local

1. Clona el repositorio:

   ```bash
   git clone https://github.com/LucasEmendoza/Raiz-verde-app.git
   ```

2. Ingresa al directorio del proyecto que contiene `package.json`:

   ```bash
   cd Raiz-verde-app/main
   ```

3. Instala las dependencias:

   ```bash
   npm ci
   ```

4. Inicia el servidor de desarrollo:

   ```bash
   npm run dev
   ```

Vite mostrará en la terminal la dirección local para abrir la aplicación en el navegador. La configuración del proyecto utiliza el puerto `3000`.

## Comandos disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo de Vite. |
| `npm run build` | Ejecuta la comprobación de TypeScript y genera la compilación de producción en `dist/`. |
| `npm run preview` | Sirve localmente la compilación de producción. |
| `npm run lint` | Ejecuta ESLint para revisar el código. |

## Persistencia y privacidad en esta versión

Actualmente no hay backend, API propia, base de datos centralizada ni autenticación. El perfil empresarial, el estado de las obligaciones, el checklist y las solicitudes de cotización se almacenan en `localStorage` del navegador.

Esto implica que:

- La información no se sincroniza entre dispositivos o navegadores.
- Borrar los datos del navegador puede eliminar la información guardada.
- Las solicitudes de cotización no se envían a gestores.
- Los catálogos y reglas se distribuyen como parte del código de la aplicación.

No se deben introducir datos personales o empresariales sensibles en esta versión de demostración.

## Consideraciones sobre la información ambiental

Raíz Verde presenta información de referencia para apoyar la identificación y organización de posibles responsabilidades ambientales. La herramienta no determina de manera definitiva las obligaciones legales de una organización.

La aplicación puede no contemplar todas las actividades, permisos, condiciones particulares, cambios regulatorios o criterios de las autoridades. Antes de ejecutar acciones o presentar información ante terceros, se recomienda:

1. Consultar el texto vigente de la norma en una fuente oficial.
2. Confirmar su ámbito territorial y material de aplicación.
3. Revisar las condiciones particulares de la actividad y operación de la empresa.
4. Validar las conclusiones con un profesional competente o con la autoridad correspondiente.

## Evolución prevista

La arquitectura actual sirve como punto de partida para futuras versiones. Entre las líneas de evolución contempladas se encuentran:

- Backend y base de datos centralizada para empresas y usuarios.
- Autenticación, roles y permisos.
- Gestión documental de evidencias, certificados y soportes.
- Calendario de obligaciones, vencimientos y notificaciones.
- Administración y actualización controlada del catálogo normativo.
- Envío y seguimiento real de solicitudes a gestores ambientales.
- Indicadores y reportes de desempeño ambiental.
- Herramientas de educación, economía circular y proyectos de impacto ambiental.
- Asistente de inteligencia artificial para consulta y orientación, con fuentes verificables.

Estas funcionalidades son propuestas de evolución y no forman parte de las capacidades implementadas actualmente.

## Contribuciones

Las sugerencias, reportes de errores y propuestas de mejora son bienvenidos. Para contribuir:

1. Abre un *issue* describiendo el problema o la mejora propuesta.
2. Para cambios de código, crea una rama independiente.
3. Realiza los cambios y verifica que `npm run build` y `npm run lint` se ejecuten correctamente.
4. Envía un *pull request* explicando el alcance de los cambios.

## Licencia

No se especifica una licencia de uso en este repositorio. Todos los derechos sobre el código permanecen reservados a sus titulares mientras no se incorpore una licencia explícita. Si el proyecto se publicará para colaboración o reutilización, se recomienda definir una licencia antes de aceptar contribuciones externas.

---

**Raíz Verde** · Tecnología para una gestión ambiental empresarial más clara y organizada en el Valle de Aburrá.
