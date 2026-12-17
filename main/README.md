# Raíz Verde

Raíz Verde es una aplicación web orientativa de cumplimiento ambiental para empresas del Valle de Aburrá. Su propósito es hacer más accesible la información ambiental: a partir de un diagnóstico breve, organiza obligaciones potencialmente aplicables, permite dar seguimiento a su cumplimiento y orienta sobre gestores y fuentes normativas.

El proyecto es un MVP educativo e informativo. No reemplaza la asesoría jurídica o ambiental, ni confirma por sí mismo que una empresa cumpla la normativa. La vigencia y aplicabilidad de cada requisito deben verificarse con las autoridades y fuentes oficiales.

## Qué permite hacer

- Registrar el perfil de una empresa: municipio, actividad económica/CIIU, tamaño, empleados y residuos generados.
- Generar una matriz de obligaciones y una lista de verificación a partir de reglas definidas en el proyecto.
- Marcar obligaciones como pendientes, en trámite o cumplidas; consultar el avance e imprimir el plan.
- Filtrar la base normativa por tema y ámbito, y consultar enlaces oficiales cuando están disponibles.
- Mostrar categorías de gestores relacionadas con los residuos seleccionados y registrar solicitudes de cotización localmente.

## Arquitectura

Es una aplicación de una sola página (SPA) cliente, construida con React y TypeScript. `src/main.tsx` monta la aplicación, `src/App.tsx` define las rutas con `HashRouter` y `src/components/Layout.tsx` proporciona la navegación y la estructura común de las páginas.

El flujo principal conecta estos módulos:

1. `src/pages/Diagnostico.tsx` recopila el perfil en cuatro pasos y lo guarda mediante los hooks de `src/lib/store.ts`.
2. `src/data/catalog.ts` contiene sectores, tipos de residuos, lista de verificación y reglas que calculan las obligaciones aplicables al perfil.
3. `src/pages/MiPlan.tsx` presenta las obligaciones generadas, permite actualizar su estado y conserva el progreso.
4. `src/pages/Normatividad.tsx` consulta y filtra el catálogo estático de `src/data/norms.ts`.
5. `src/pages/Gestores.tsx` filtra las categorías del catálogo `src/data/gestores.ts` según los residuos del perfil.

Los tipos compartidos del dominio están en `src/data/model.ts`. Los componentes visuales reutilizables están en `src/components/ui/` y se apoyan principalmente en Radix UI, Tailwind CSS y utilidades de `src/lib/utils.ts`. Los estilos globales y de la aplicación viven en `src/index.css` y `src/App.css`.

### Persistencia y alcance

No hay servidor, API, base de datos, cuentas ni autenticación. El perfil, los estados de obligaciones, la lista anual y las solicitudes de cotización se guardan en `localStorage` del navegador; por tanto, no se sincronizan entre dispositivos ni se envían a gestores. El catálogo normativo, las reglas y las categorías también son datos estáticos incluidos en el código.

La aplicación está configurada como PWA mediante `vite-plugin-pwa`, con actualización automática del service worker y caché de fuentes externas. Está pensada como punto de partida funcional que podría conectarse más adelante a servicios de verificación y envío de solicitudes.

## Tecnologías

- React 19, TypeScript y Vite
- React Router (navegación con hash)
- Tailwind CSS y Radix UI
- `vite-plugin-pwa`

## Requisitos

- Node.js 20 o superior
- npm

## Desarrollo

Desde el directorio que contiene `package.json`:

```bash
npm ci
npm run dev
```

Vite inicia el servidor local en el puerto `3000`.

## Comandos

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Ejecuta la comprobación de TypeScript y genera la versión de producción en `dist/` |
| `npm run preview` | Sirve localmente la compilación de producción |
| `npm run lint` | Ejecuta ESLint |

## Estructura principal

```text
src/
├── components/
│   ├── ui/            # Componentes reutilizables de interfaz
│   └── Layout.tsx     # Cabecera, navegación y pie de página
├── data/
│   ├── catalog.ts     # Sectores, residuos, reglas y checklist
│   ├── gestores.ts    # Categorías y criterios de verificación
│   ├── model.ts       # Tipos del dominio
│   └── norms.ts       # Catálogo normativo
├── lib/
│   ├── store.ts       # Hooks y persistencia en localStorage
│   └── utils.ts       # Utilidades compartidas
├── pages/             # Inicio, diagnóstico, plan, normas y gestores
├── App.tsx            # Rutas de la aplicación
└── main.tsx           # Punto de entrada de React
```

La base normativa y las reglas son referencias mantenidas en el proyecto; pueden quedar desactualizadas o no cubrir particularidades de cada empresa. Antes de tomar decisiones, consulta la fuente oficial correspondiente.
