# DashFlow - Tablero Financiero Personal

## Descripción

Aplicación web para gestión financiera personal con Laravel, Inertia + React y MySQL. Desplegada en Hostinger.

## Stack

- **Backend:** Laravel 11/12 + PHP 8.2+
- **Frontend:** React + Inertia.js + Tailwind CSS v4 + Headless UI
- **Base de datos:** MySQL
- **Gráficos:** Chart.js + react-chartjs-2
- **Tablas:** @tanstack/react-table
- **Formularios:** react-hook-form + zod
- **PDF:** Laravel DomPDF
- **Colas:** Database queue + cron (Hostinger)
- **Autenticación:** Laravel Breeze + Sanctum
- **Hosting:** Hostinger (Business/Cloud)

## Estructura del proyecto

```
DashFlow/
├── AGENTS.md
├── 01-Documento-Funcional.md
├── 02-Propuesta-Tecnica-Arquitectura.md
├── 03-Dudas-Funcionales-Tecnicas.md
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   ├── Requests/
│   │   └── Resources/
│   ├── Models/
│   ├── Services/
│   └── Jobs/
├── resources/
│   ├── js/
│   │   ├── Components/
│   │   ├── Pages/
│   │   └── Layouts/
│   └── views/
├── database/
│   └── migrations/
├── routes/
│   ├── web.php
│   └── console.php
└── tests/
```

## Módulos (orden de implementación)

1. **Setup y Base** — Autenticación, layout, navegación
2. **Módulo Financiero** — Categorías, fuentes de ingreso, movimientos, dashboard
3. **Presupuesto y Flujo** — Presupuesto vs real, asignación ingresos, proyección
4. **Deudas e Inversiones** — Deudas con corrección manual, estrategias, inversiones, ahorro
5. **Objetivos y CRM** — Objetivos configurables, CRM ZyntraPOS
6. **Agenda e Indicadores** — Planificador semanal, hábitos diarios, reportes PDF
7. **Automatizaciones** — Recordatorios, backups, testing, optimización

## Perfiles requeridos para implementación

| Perfil | Responsabilidades | Skills IA asociadas |
|---|---|---|
| **Backend Laravel** | Modelos, migraciones, controladores, servicios, jobs, rutas, validación, tests | laravel-11-12-app-guidelines, laravel-specialist |
| **Frontend React + Inertia** | Componentes, páginas, estado, formularios, integración con Inertia, consumo de datos | vercel-react-best-practices, laravel-inertia-react |
| **UI/Tailwind** | Diseño responsive, componentes visuales, temas, accesibilidad, paletas, tipografía | tailwind-4-docs, design |
| **Base de datos** | Migraciones, consultas, relaciones, índices, optimización MySQL | mysql |
| **DevOps/Despliegue** | Configuración Hostinger, cron jobs, backups, CI/CD, SSL | - |
| **Git/Versionado** | Workflow git, conventional commits, pull requests, tags | git-workflow-and-versioning |

## Convenciones

- Sigue la estructura de Laravel 11/12: `bootstrap/app.php`, `bootstrap/providers.php`
- Usa Eloquent con relaciones; evita `DB::` raw queries
- Crea Form Request classes para validación
- Rutas nombradas con `route()`
- Páginas Inertia en `resources/js/Pages/`
- Usa `<Link>` de Inertia para navegación
- Tailwind v4: `@import "tailwindcss"`, `@theme` para tokens
- Tests con PHPUnit (`php artisan test`)
- Corre `vendor/bin/pint --dirty` antes de finalizar cambios

## Reglas importantes

- Preguntar antes de operaciones destructivas (migrate:fresh, rollback)
- NO subir secrets al repositorio
- NO asumir librerías no instaladas — revisar package.json y composer.json
- Los reportes PDF usan DomPDF con template propio
- Las colas usan `QUEUE_CONNECTION=database` en Hostinger

## Referencias

- `01-Documento-Funcional.md` — Requerimientos, HU, casos de uso
- `02-Propuesta-Tecnica-Arquitectura.md` — Arquitectura, BD, API
- `03-Dudas-Funcionales-Tecnicas.md` — Decisiones tomadas

## Skills IA instaladas

- `laravel-11-12-app-guidelines` — Workflow para Laravel 11/12
- `laravel-specialist` — Eloquent, API, queues, testing
- `vercel-react-best-practices` — Optimización React
- `laravel-inertia-react` — Patrones Laravel + Inertia + React
- `tailwind-4-docs` — Documentación Tailwind v4
- `mysql` — Buenas prácticas MySQL
- `git-workflow-and-versioning` — Workflow Git profesional
- `find-skills` — Búsqueda de nuevas skills
