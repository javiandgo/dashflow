# DashFlow

**Panel de Control Financiero Personal** — Aplicación web para gestión financiera personal construida con Laravel, React + Inertia y Tailwind CSS.

## Características

- **Dashboard** — KPIs resumidos con gráficos de ingresos, gastos, flujo neto y patrimonio
- **Movimientos** — Registro de ingresos y gastos con categorización y filtros
- **Categorías** — Gestión de categorías presupuestadas
- **Fuentes de Ingreso** — Ingresos recurrentes y variables
- **Presupuesto vs Real** — Comparativa mensual
- **Deudas** — Seguimiento con estrategias Bola de Nieve / Avalancha
- **Inversiones** — Portafolio con rendimiento global
- **Ahorro** — Metas de ahorro con progreso
- **Objetivos** — Métricas configurables con semáforo
- **CRM** — Gestión de prospectos y clientes (ZyntraPOS)
- **Agenda Semanal** — Planificador por bloques
- **Indicadores Personales** — Registro diario con calendario mensual
- **Flujo de Caja** — Proyección a futuro con supuestos
- **Reportes PDF** — Reporte mensual descargable
- **Multilenguaje** — Español/Inglés conmutables
- **Automatizaciones** — Recordatorios y backups programados

## Stack

| Capa | Tecnología |
|---|---|
| Backend | Laravel 12, PHP 8.2+ |
| Frontend | React 19, Inertia.js, Tailwind CSS v4 |
| Base de datos | MySQL |
| Gráficos | Chart.js + react-chartjs-2 |
| Tablas | @tanstack/react-table |
| Formularios | react-hook-form + zod |
| PDF | Laravel DomPDF |
| Colas | Database queue |
| Autenticación | Laravel Breeze + Sanctum |

## Requisitos

- PHP 8.2+
- Composer
- Node.js 20+
- MySQL 8.0+

## Instalación

```bash
git clone https://github.com/tu-usuario/dashflow.git
cd dashflow

composer install
npm install

cp .env.example .env
php artisan key:generate

# Configura tu base de datos en .env y luego:
php artisan migrate --seed

npm run build
```

## Desarrollo

```bash
npm run dev
php artisan serve
```

## Producción

```bash
npm run build
php artisan optimize
```

## Estructura

```
app/
├── Http/Controllers/    — 16 controladores
├── Http/Requests/       — 10 form requests
├── Models/              — 18 modelos Eloquent
├── Services/            — 4 servicios
├── Jobs/                — Jobs de cola
resources/
├── js/
│   ├── Components/      — 11 componentes compartidos
│   ├── Pages/           — 15+ páginas Inertia
│   ├── Layouts/         — Autenticado e Invitado
│   └── Hooks/           — useTranslation
├── css/app.css          — Tailwind v4
└── views/pdfs/          — Template PDF
database/
├── migrations/          — 22 migraciones
└── seeders/             — Seeders del sistema
lang/                    — es.json, en.json
routes/
├── web.php
└── auth.php
```

## Licencia

MIT
