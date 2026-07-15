# Propuesta Técnica y de Arquitectura - DashFlow

**Versión:** 2.0  
**Fecha:** Julio 2026  
**Proyecto:** DashFlow - Tablero Financiero Personal

---

## 1. Resumen Ejecutivo

DashFlow es una aplicación web financiera personal construida con **Laravel** (backend) e **Inertia + React** (frontend), que reemplaza la aproximación inicial de Google Sheets. La aplicación centraliza la gestión de ingresos, gastos, presupuesto, deudas, inversiones, objetivos, CRM de ZyntraPOS, agenda semanal e indicadores personales en una sola plataforma con una base de datos relacional.

---

## 2. Stack Tecnológico

### 2.1 Opción recomendada: Laravel + Inertia + React

| Componente    | Tecnología                           | Propósito                                                      |
| ------------- | ------------------------------------ | -------------------------------------------------------------- |
| Backend       | Laravel 11/12                        | API, lógica de negocio, autenticación, autorización            |
| Frontend      | React + Inertia.js                   | SPA con renderizado del lado del servidor cuando sea necesario |
| Estilos       | Tailwind CSS v4                      | Interfaz responsive y moderna                                  |
| Base de datos | MySQL (Hostinger)                    | Persistencia relacional de datos                               |
| Autenticación | Laravel Breeze / Jetstream + Sanctum | Login, registro, API tokens                                    |
| Reportes PDF  | Laravel DomPDF / Barryvdh DomPDF     | Generación de reportes mensuales                               |
| Colas         | Laravel Horizon / Redis              | Notificaciones, recordatorios, procesos en segundo plano       |
| Backups       | Laravel Backup (Spatie)              | Backup automático de base de datos                             |
| Versionado    | Git + GitHub                         | Control de versiones                                           |
| Testing       | PHPUnit + Laravel Dusk / Pest        | Pruebas unitarias, de integración y E2E                        |

### 2.2 Frontend

| Componente | Tecnología | Propósito |
|---|---|---|
| Frontend | React + Inertia.js | SPA con renderizado del lado del servidor, rutas compartidas, estado mínimo |
| Estilos | Tailwind CSS v4 + Headless UI | Interfaz responsive, componentes accesibles |
| Gráficos | Chart.js + react-chartjs-2 | Dashboard, evolución deuda, distribución de gastos |
| Tablas | @tanstack/react-table | Tablas con filtros, ordenamiento, paginación |
| Formularios | react-hook-form + zod | Validación client-side y server-side |

**Por qué Inertia + React:** Permite construir una SPA moderna sin necesidad de API REST separada, manteniendo el enrutamiento y la autorización del lado de Laravel. Ideal para un proyecto individual donde la velocidad de desarrollo es prioritaria.

---

## 3. Arquitectura del Sistema

```
┌─────────────────────────────────────────────────────────────┐
│                    CLIENTE (Browser)                         │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              React SPA (Inertia.js)                   │   │
│  │  Dashboard │ Presupuesto │ Deudas │ CRM │ Agenda...   │   │
│  └─────────────────────┬────────────────────────────────┘   │
│                        │ HTTP (JSON/Inertia)                │
└────────────────────────┼────────────────────────────────────┘
                         │
┌────────────────────────┼────────────────────────────────────┐
│               LARAVEL  │  (Backend API)                      │
│                        ▼                                    │
│  ┌──────────────────────────────────────────────────────┐   │
│  │                Route / Controller Layer                │   │
│  │  ┌─────────┐ ┌──────────┐ ┌──────────┐ ┌─────────┐  │   │
│  │  │Dashboard│ │Presupuesto│ │ Deudas   │ │ Objetivos│  │   │
│  │  │Controller│ │Controller │ │Controller│ │Controller│  │   │
│  │  └─────────┘ └──────────┘ └──────────┘ └─────────┘  │   │
│  └──────────────────────┬───────────────────────────────┘   │
│                         │                                    │
│  ┌──────────────────────┴───────────────────────────────┐   │
│  │                  Service Layer                        │   │
│  │  ┌──────────┐ ┌──────────┐ ┌───────────┐ ┌────────┐ │   │
│  │  │Ingreso   │ │ Gasto    │ │DeudaService│ │Proyección│ │   │
│  │  │Service   │ │Service   │ │           │ │Service  │ │   │
│  │  └──────────┘ └──────────┘ └───────────┘ └────────┘ │   │
│  └──────────────────────┬───────────────────────────────┘   │
│                         │                                    │
│  ┌──────────────────────┴───────────────────────────────┐   │
│  │                   Eloquent ORM                        │   │
│  │  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌───┐ │   │
│  │  │Movim.│ │Fuente│ │Deuda │ │Invers│ │Objtv │ │CRM│ │   │
│  │  │      │ │Ingreso│ │      │ │      │ │      │ │   │ │   │
│  │  └──────┘ └──────┘ └──────┘ └──────┘ └──────┘ └───┘ │   │
│  └──────────────────────┬───────────────────────────────┘   │
│                         │                                    │
│  ┌──────────────────────┴───────────────────────────────┐   │
│  │                     MySQL                              │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐   │
│  │           Job Queue (Redis + Horizon)                 │   │
│  │  ┌───────────────────┐ ┌──────────────────────────┐  │   │
│  │  │ RecordatorioJob    │ │ GenerarReportePDFJob    │  │   │
│  │  └───────────────────┘ └──────────────────────────┘  │   │
│  │  ┌───────────────────┐ ┌──────────────────────────┐  │   │
│  │  │ BackupJob         │ │ RecalcularProyeccionJob  │  │   │
│  │  └───────────────────┘ └──────────────────────────┘  │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

### 3.1 Flujo de datos

1. **Captura**: El usuario registra movimientos desde la interfaz web (React) en cualquier dispositivo.
2. **Validación**: Laravel valida los datos (categorías, tipos, montos) y los persiste en la base de datos.
3. **Procesamiento**: Los servicios de aplicación calculan impacto en presupuesto, flujo de caja y objetivos.
4. **Proyección**: El servicio de proyección combina datos reales con supuestos para generar flujo a futuro.
5. **Dashboard**: Consultas optimizadas agregan datos en tiempo real para los KPIs y gráficos.
6. **Tareas en segundo plano**: Colas procesan recordatorios, backups y generación de reportes.

---

## 4. Diseño de Base de Datos

### 4.1 Modelo Entidad-Relación (Diagrama conceptual)

```
┌─────────────┐     ┌──────────────────┐     ┌──────────────┐
│  users      │1──N│  income_sources   │1──N│  movements    │
└─────────────┘     └──────────────────┘     └──────┬───────┘
      1│                                            │        │
       │                                     ┌──────┴──┐ ┌───┴──────┐
       │                                     │categories│ │payment_  │
       │                                     └─────────┘ │methods   │
       │                                                 └──────────┘
       │
       │  ┌──────────┐  ┌────────────┐  ┌──────────────┐
       ├──│  debts   │  │investments │  │  savings      │
       │  └────┬─────┘  └─────┬──────┘  └──────┬───────┘
       │       │              │                 │
       │  ┌────┴─────┐  ┌────┴──────┐  ┌───────┴──────┐
       │  │debt_     │  │investment_│  │saving_goals  │
       │  │payments  │  │updates    │  └──────────────┘
       │  └──────────┘  └───────────┘
       │
       │  ┌──────────┐  ┌──────────┐  ┌──────────────┐
       ├──│objectives│  │   crm    │  │weekly_agenda  │
       │  └────┬─────┘  └────┬─────┘  └──────┬───────┘
       │       │             │                │
       │  ┌────┴─────┐  ┌───┴────┐  ┌───────┴───────┐
       │  │objective_│  │crm_    │  │agenda_tasks   │
       │  │progress   │  │contacts│  └───────────────┘
       │  └──────────┘  └────────┘
       │
       │  ┌──────────────────┐  ┌──────────────┐
       └──│personal_indicators│  │settings       │
          └────────┬─────────┘  └──────────────┘
                   │
          ┌────────┴────────┐
          │indicator_entries │
          └─────────────────┘
```

### 4.2 Tablas principales

#### users

| Campo      | Tipo      | Notas                   |
| ---------- | --------- | ----------------------- |
| id         | bigint PK |                         |
| name       | string    |                         |
| email      | string    | unique                  |
| password   | string    | hashed                  |
| timezone   | string    | Default: America/Bogota |
| created_at | timestamp |                         |

#### income_sources

| Campo        | Tipo      | Notas                     |
| ------------ | --------- | ------------------------- |
| id           | bigint PK |                           |
| user_id      | bigint FK |                           |
| name         | string    |                           |
| type         | enum      | recurrent / variable      |
| amount       | decimal   | NULL si variable          |
| frequency    | enum      | monthly, biweekly, weekly |
| period_start | tinyint   | día del mes inicio        |
| period_end   | tinyint   | día del mes fin           |
| is_active    | boolean   |                           |
| created_at   | timestamp |                           |

#### movements

| Campo             | Tipo      | Notas            |
| ----------------- | --------- | ---------------- |
| id                | bigint PK |                  |
| user_id           | bigint FK |                  |
| type              | enum      | income / expense |
| category_id       | bigint FK |                  |
| income_source_id  | bigint FK | NULL si es gasto |
| description       | string    |                  |
| amount            | decimal   | > 0              |
| payment_method_id | bigint FK |                  |
| movement_date     | date      |                  |
| notes             | text      | nullable         |
| created_at        | timestamp |                  |

#### categories

| Campo         | Tipo      | Notas                     |
| ------------- | --------- | ------------------------- |
| id            | bigint PK |                           |
| user_id       | bigint FK |                           |
| name          | string    |                           |
| type          | enum      | income / expense          |
| budget_amount | decimal   | presupuesto mensual       |
| is_system     | boolean   | true para categorías base |
| sort_order    | integer   |                           |
| created_at    | timestamp |                           |

#### payment_methods

| Campo      | Tipo      | Notas |
| ---------- | --------- | ----- |
| id         | bigint PK |       |
| user_id    | bigint FK |       |
| name       | string    |       |
| is_system  | boolean   |       |
| created_at | timestamp |       |

**Valores por defecto:** Efectivo, Transferencia bancaria, Llave, Nequi, Daviplata, Tarjeta débito, Tarjeta crédito, PayPal

#### debts

| Campo           | Tipo      | Notas             |
| --------------- | --------- | ----------------- |
| id              | bigint PK |                   |
| user_id         | bigint FK |                   |
| creditor        | string    |                   |
| initial_balance | decimal   |                   |
| current_balance | decimal   |                   |
| interest_rate   | decimal   | % mensual o anual |
| monthly_payment | decimal   |                   |
| payment_type    | enum      | fixed / variable  |
| start_date      | date      |                   |
| created_at      | timestamp |                   |

#### debt_payments

| Campo             | Tipo      | Notas                    |
| ----------------- | --------- | ------------------------ |
| id                | bigint PK |                          |
| debt_id           | bigint FK |                          |
| expected_amount   | decimal   |                          |
| real_amount       | decimal   |                          |
| difference        | decimal   | real - expected          |
| difference_reason | text      | nullable (seguros, etc.) |
| payment_date      | date      |                          |
| new_balance       | decimal   | saldo después del pago   |
| is_extraordinary  | boolean   |                          |
| created_at        | timestamp |                          |

#### investments

| Campo            | Tipo      | Notas |
| ---------------- | --------- | ----- |
| id               | bigint PK |       |
| user_id          | bigint FK |       |
| name             | string    |       |
| type             | string    |       |
| initial_amount   | decimal   |       |
| current_amount   | decimal   |       |
| estimated_return | decimal   | %     |
| created_at       | timestamp |       |

#### investment_updates

| Campo             | Tipo      | Notas     |
| ----------------- | --------- | --------- |
| id                | bigint PK |           |
| investment_id     | bigint FK |           |
| previous_amount   | decimal   |           |
| new_amount        | decimal   |           |
| return_percentage | decimal   | calculado |
| update_date       | date      |           |
| notes             | text      | nullable  |

#### savings_goals

| Campo          | Tipo      | Notas |
| -------------- | --------- | ----- |
| id             | bigint PK |       |
| user_id        | bigint FK |       |
| name           | string    |       |
| target_amount  | decimal   |       |
| current_amount | decimal   |       |
| target_date    | date      |       |
| created_at     | timestamp |       |

#### objectives

| Campo            | Tipo      | Notas                                             |
| ---------------- | --------- | ------------------------------------------------- |
| id               | bigint PK |                                                   |
| user_id          | bigint FK |                                                   |
| name             | string    |                                                   |
| metric_type      | string    | savings, debt_reduction, net_worth, clients, etc. |
| target_value     | decimal   |                                                   |
| current_value    | decimal   | calculado automáticamente                         |
| period_type      | enum      | monthly, quarterly, yearly                        |
| green_threshold  | integer   | %                                                 |
| yellow_threshold | integer   | %                                                 |
| start_date       | date      |                                                   |
| end_date         | date      |                                                   |
| is_active        | boolean   |                                                   |
| created_at       | timestamp |                                                   |

#### crm_contacts

| Campo           | Tipo      | Notas                                                                 |
| --------------- | --------- | --------------------------------------------------------------------- |
| id              | bigint PK |                                                                       |
| user_id         | bigint FK |                                                                       |
| name            | string    |                                                                       |
| type            | enum      | prospect / client                                                     |
| status          | enum      | prospect: prospecto, cotizando, negociacion; client: activo, inactivo |
| is_recurring    | boolean   |                                                                       |
| license_value   | decimal   |                                                                       |
| monthly_support | decimal   |                                                                       |
| next_follow_up  | date      |                                                                       |
| next_action     | text      |                                                                       |
| created_at      | timestamp |                                                                       |

#### weekly_agendas

| Campo      | Tipo      | Notas              |
| ---------- | --------- | ------------------ |
| id         | bigint PK |                    |
| user_id    | bigint FK |                    |
| week_start | date      | lunes de la semana |
| created_at | timestamp |                    |

#### agenda_tasks

| Campo          | Tipo      | Notas                                           |
| -------------- | --------- | ----------------------------------------------- |
| id             | bigint PK |                                                 |
| agenda_id      | bigint FK |                                                 |
| block_type     | enum      | trabajo, familia, gimnasio, zyntrapos, descanso |
| title          | string    |                                                 |
| description    | text      | nullable                                        |
| is_completed   | boolean   |                                                 |
| is_recurring   | boolean   |                                                 |
| scheduled_time | time      | nullable                                        |
| sort_order     | integer   |                                                 |
| created_at     | timestamp |                                                 |

#### personal_indicators

| Campo      | Tipo      | Notas                      |
| ---------- | --------- | -------------------------- |
| id         | bigint PK |                            |
| user_id    | bigint FK |                            |
| name       | string    |                            |
| type       | enum      | boolean / numeric / rating |
| icon       | string    | nullable                   |
| is_system  | boolean   |                            |
| created_at | timestamp |                            |

**Valores por defecto:** Horas sueño (numeric), Días gimnasio (boolean), Horas ZyntraPOS (numeric), Tiempo con hijos (numeric), Estado de ánimo (rating 1-5)

#### indicator_entries

| Campo        | Tipo      | Notas                      |
| ------------ | --------- | -------------------------- |
| id           | bigint PK |                            |
| indicator_id | bigint FK |                            |
| entry_date   | date      |                            |
| value        | string    |                            |
| created_at   | timestamp |                            |
| **unique**   |           | (indicator_id, entry_date) |

#### settings

| Campo      | Tipo      | Notas                                              |
| ---------- | --------- | -------------------------------------------------- |
| id         | bigint PK |                                                    |
| user_id    | bigint FK | unique                                             |
| config     | jsonb     | { green_threshold: 80, yellow_threshold: 50, ... } |
| created_at | timestamp |                                                    |
| updated_at | timestamp |                                                    |

#### cash_flow_projections

| Campo                  | Tipo      | Notas                                 |
| ---------------------- | --------- | ------------------------------------- |
| id                     | bigint PK |                                       |
| user_id                | bigint FK |                                       |
| month                  | date      | primer día del mes                    |
| initial_balance        | decimal   |                                       |
| total_income           | decimal   |                                       |
| total_expenses         | decimal   |                                       |
| debt_payments          | decimal   |                                       |
| extraordinary_payments | decimal   |                                       |
| final_balance          | decimal   |                                       |
| is_actual              | boolean   | true = datos reales, false = supuesto |
| created_at             | timestamp |                                       |
| updated_at             | timestamp |                                       |

#### budget_assignments

| Campo            | Tipo      | Notas                                   |
| ---------------- | --------- | --------------------------------------- |
| id               | bigint PK |                                         |
| income_source_id | bigint FK |                                         |
| category_id      | bigint FK |                                         |
| percentage       | decimal   | % del ingreso asignado a esta categoría |
| created_at       | timestamp |                                         |

---

## 5. API de Backend

### 5.1 Estructura de rutas (Laravel)

```
GET    /api/dashboard/kpi                    → DashboardController@kpi
GET    /api/dashboard/charts                 → DashboardController@charts

GET    /api/movements                        → MovementController@index
POST   /api/movements                        → MovementController@store
GET    /api/movements/{id}                   → MovementController@show
PUT    /api/movements/{id}                   → MovementController@update
DELETE /api/movements/{id}                   → MovementController@destroy
GET    /api/movements/export                 → MovementController@export

GET    /api/income-sources                   → IncomeSourceController@index
POST   /api/income-sources                   → IncomeSourceController@store
PUT    /api/income-sources/{id}              → IncomeSourceController@update
DELETE /api/income-sources/{id}              → IncomeSourceController@destroy

GET    /api/categories                       → CategoryController@index
POST   /api/categories                       → CategoryController@store
PUT    /api/categories/{id}                  → CategoryController@update
DELETE /api/categories/{id}                  → CategoryController@destroy

GET    /api/debts                            → DebtController@index
POST   /api/debts                            → DebtController@store
GET    /api/debts/{id}                       → DebtController@show
POST   /api/debts/{id}/payments              → DebtController@registerPayment
GET    /api/debts/strategies                 → DebtController@compareStrategies

GET    /api/investments                      → InvestmentController@index
POST   /api/investments                      → InvestmentController@store
POST   /api/investments/{id}/updates         → InvestmentController@addUpdate

GET    /api/savings                          → SavingController@index
POST   /api/savings                          → SavingController@store
POST   /api/savings/{id}/contributions       → SavingController@addContribution

GET    /api/objectives                       → ObjectiveController@index
POST   /api/objectives                       → ObjectiveController@store
PUT    /api/objectives/{id}                  → ObjectiveController@update
DELETE /api/objectives/{id}                  → ObjectiveController@destroy

GET    /api/crm                              → CrmController@index
POST   /api/crm                              → CrmController@store
PUT    /api/crm/{id}                         → CrmController@update
DELETE /api/crm/{id}                         → CrmController@destroy

GET    /api/agenda                           → AgendaController@index
POST   /api/agenda                           → AgendaController@store
PUT    /api/agenda/tasks/{id}                → AgendaController@toggleTask
DELETE /api/agenda/tasks/{id}                → AgendaController@deleteTask

GET    /api/personal-indicators              → IndicatorController@index
POST   /api/personal-indicators              → IndicatorController@store
POST   /api/personal-indicators/{id}/entries → IndicatorController@addEntry

GET    /api/cash-flow                        → CashFlowController@index
POST   /api/cash-flow/assumptions            → CashFlowController@saveAssumptions

GET    /api/reports/monthly                  → ReportController@monthly
GET    /api/reports/monthly/download         → ReportController@downloadPDF

GET    /api/settings                         → SettingController@index
PUT    /api/settings                         → SettingController@update
```

### 5.2 Autenticación

- Laravel Sanctum para SPA authentication (cookies) o tokens.
- Login, registro, logout, password reset.
- Middleware `auth:sanctum` en todas las rutas protegidas.

---

## 6. Frontend (React + Inertia)

### 6.1 Estructura de páginas

```
/pages
├── Dashboard.jsx                    → KPIs + gráficos
├── Movements/
│   ├── Index.jsx                    → Lista + filtros
│   └── Form.jsx                     → Crear/editar movimiento
├── IncomeSources/
│   ├── Index.jsx                    → Lista fuentes de ingreso
│   └── Form.jsx                     → Crear/editar fuente
├── Budget/
│   ├── Index.jsx                    → Presupuesto vs real
│   └── Categories.jsx               → Gestión de categorías
├── Debts/
│   ├── Index.jsx                    → Lista de deudas
│   ├── Detail.jsx                   → Detalle + pagos
│   └── Strategies.jsx               → Comparación Bola Nieve / Avalancha
├── Investments/
│   ├── Index.jsx                    → Lista inversiones
│   └── Detail.jsx                   → Detalle + actualizaciones
├── Savings/
│   └── Index.jsx                    → Metas de ahorro
├── Objectives/
│   ├── Index.jsx                    → Lista objetivos
│   └── Form.jsx                     → Crear objetivo
├── Crm/
│   ├── Index.jsx                    → Pipeline prospectos + clientes
│   └── Form.jsx                     → Crear/editar contacto
├── Agenda/
│   └── WeekView.jsx                 → Vista semanal con tareas
├── PersonalIndicators/
│   └── Index.jsx                    → Registro diario
├── Reports/
│   └── Monthly.jsx                  → Reporte mensual
├── Settings/
│   └── Index.jsx                    → Panel de configuración
└── Auth/
    ├── Login.jsx
    ├── Register.jsx
    └── ForgotPassword.jsx
```

### 6.2 Componentes compartidos

```
/components
├── Layout.jsx                       → Layout principal con navegación
├── KPICard.jsx                      → Tarjeta de indicador
├── ChartWrapper.jsx                 → Contenedor de gráficos (Chart.js)
├── DataTable.jsx                    → Tabla con filtros y paginación
├── Semaphore.jsx                    → Indicador de semáforo
├── MonthlySelector.jsx              → Selector de mes
├── ExportButton.jsx                 → Botón exportación
├── NotificationBell.jsx             → Notificaciones in-app
└── LoadingSpinner.jsx
```

### 6.3 Librerías frontend

| Librería                   | Propósito                         |
| -------------------------- | --------------------------------- |
| Chart.js + react-chartjs-2 | Gráficos del dashboard            |
| @tanstack/react-table      | Tablas con filtros y ordenamiento |
| @headlessui/react          | Modales, menús, transiciones      |
| Heroicons / Lucide         | Iconografía                       |
| date-fns                   | Manejo de fechas                  |
| axios                      | HTTP client                       |
| zod + react-hook-form      | Validación de formularios         |

---

## 7. Automatizaciones (Jobs + Schedule)

### 7.1 Tareas programadas (Laravel Scheduler)

| Tarea                           | Frecuencia         | Descripción                                                  |
| ------------------------------- | ------------------ | ------------------------------------------------------------ |
| `app:generate-monthly-backup`   | Diaria             | Backup de BD a disco + GitHub                                |
| `app:send-weekly-reminder`      | Domingo 20:00      | Correo con resumen de gastos semanal                         |
| `app:recalculate-projections`   | Primer día del mes | Recalcular flujo de caja proyectado                          |
| `app:generate-recurring-income` | Diaria             | Generar movimientos de ingresos recurrentes según su período |
| `app:check-pending-indicators`  | Diaria 21:00       | Notificar si no se registraron indicadores del día           |

### 7.2 Jobs en cola (Redis + Horizon)

| Job                     | Disparador                 | Descripción                                      |
| ----------------------- | -------------------------- | ------------------------------------------------ |
| `GenerateMonthlyReport` | Bajo demanda               | Genera PDF y lo pone a disposición para descarga |
| `SendEmailNotification` | Evento                     | Enviar correo de recordatorio o alerta           |
| `RecalculateDashboard`  | Evento (movimiento creado) | Recalcular KPIs del dashboard                    |
| `CreateBackup`          | Schedule                   | Backup de BD y archivos                          |

---

## 8. Plan de Implementación

### Fase 1: Setup y Base (Semanas 1-2)

- Inicializar proyecto Laravel + Inertia + React + Tailwind.
- Configurar base de datos y migraciones.
- Implementar autenticación (Laravel Breeze/Jetstream).
- Crear layout base y navegación responsive.

### Fase 2: Módulo Financiero Base (Semanas 3-4)

- CRUD de categorías y medios de pago.
- Gestión de fuentes de ingreso.
- Registro de movimientos (ingresos y gastos).
- Dashboard con KPIs básicos y gráficos.

### Fase 3: Presupuesto y Flujo de Caja (Semanas 5-6)

- Presupuesto mensual por categoría con comparativa vs real.
- Asignación de fuentes de ingreso a categorías de gasto.
- Proyección de flujo de caja (datos reales + supuestos).
- Dashboard financiero completo.

### Fase 4: Deudas e Inversiones (Semanas 7-8)

- Gestión de deudas con pagos y corrección manual.
- Estrategias Bola de Nieve vs Avalancha.
- Registro de inversiones y actualizaciones de saldo.
- Metas de ahorro.

### Fase 5: Objetivos y CRM (Semanas 9-10)

- Objetivos financieros configurables con semáforo.
- CRM de ZyntraPOS (prospectos + clientes).
- Vinculación de clientes activos con MRR.

### Fase 6: Agenda, Indicadores y Reportes (Semanas 11-12)

- Planificador semanal con tareas y recurrencia.
- Registro diario de indicadores personales con alertas.
- Generación de reporte PDF mensual.
- Panel de configuración.

### Fase 7: Automatizaciones y Pulido (Semanas 13-14)

- Recordatorios programados.
- Backups automáticos.
- Pruebas (unitarias, integración, E2E).
- Optimización de rendimiento.
- Documentación.

---

## 9. Estimación de esfuerzo

| Fase                                  | Días estimados | Entregable                               |
| ------------------------------------- | -------------- | ---------------------------------------- |
| Fase 1: Setup y Base                  | 8              | Proyecto funcional con auth y navegación |
| Fase 2: Módulo Financiero Base        | 12             | CRUDs + dashboard básico                 |
| Fase 3: Presupuesto y Flujo           | 10             | Presupuesto, asignación, proyección      |
| Fase 4: Deudas e Inversiones          | 10             | Deudas, estrategias, inversiones, ahorro |
| Fase 5: Objetivos y CRM               | 8              | Objetivos configurables + CRM            |
| Fase 6: Agenda, Indicadores, Reportes | 12             | Agenda, hábitos, PDF, settings           |
| Fase 7: Automatizaciones y Pulido     | 10             | Jobs, backups, tests, docs               |
| **Total**                             | **70 días**    |                                          |

---

## 10. Despliegue

### 10.1 Entorno de desarrollo

- Laravel Sail (Docker) para desarrollo local.
- MySQL en contenedor.
- Mailpit para correos en desarrollo.

### 10.2 Entorno de producción (Hostinger)

| Servicio       | Especificación Hostinger                    |
| -------------- | ------------------------------------------- |
| Hosting        | Plan Business o Cloud Hosting (Hostinger)   |
| PHP            | 8.2+ (soportado por Hostinger)              |
| Base de datos  | MySQL (incluido en el plan)                 |
| Node.js        | Necesario para build de assets frontend     |
| Colas          | Cron jobs + MySQL queue (evitar Redis si el plan no lo incluye) |
| Almacenamiento | Disco del hosting + GitHub para assets      |
| SSL            | SSL gratuito incluido (Let's Encrypt)       |
| Dominio        | Configurar dominio o subdominio             |
| CI/CD          | GitHub Actions + despliegue por FTP/SSH     |
| Email          | Mail hosting de Hostinger o Gmail SMTP      |

**Nota de Hostinger:** Los planes Business soportan Laravel sin problemas. Para colas, se recomienda usar `QUEUE_CONNECTION=database` si no hay Redis disponible, o configurar un worker con cron.

---

## 11. Riesgos y Mitigaciones

| Riesgo                                  | Impacto | Probabilidad | Mitigación                                      |
| --------------------------------------- | ------- | ------------ | ----------------------------------------------- |
| Complejidad del modelo de datos         | Medio   | Media        | Validar diseño de BD antes de implementar       |
| Tiempo de desarrollo extenso (70 días)  | Alto    | Alta         | Priorizar Fase 2-3 como MVP funcional           |
| Limitaciones de Hostinger (Redis, workers) | Medio | Media | Usar `QUEUE_CONNECTION=database` y cron jobs |
| Escalabilidad futura                    | Bajo    | Baja         | Arquitectura modular permite crecer por módulos |
| Dependencia de servicios cloud          | Medio   | Baja         | Datos siempre exportables, BD portable          |

---

## 12. Mantenimiento y Evolución

- **Backups**: Diarios automáticos + respaldo en GitHub.
- **Monitoreo**: Laravel Horizon para colas, logs estructurados.
- **Testing**: PHPUnit para backend, Laravel Dusk o Playwright para E2E.
- **Documentación**: README, comentarios en código, docblock en servicios.
- **Evolución**: Arquitectura modular permite añadir módulos sin afectar existentes.
