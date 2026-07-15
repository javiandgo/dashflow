# Documento de Dudas Funcionales y Técnicas - DashFlow

**Versión:** 2.0 (Decisiones tomadas)  
**Fecha:** Julio 2026

---

## Instrucciones

Este documento recopila las dudas que surgieron durante el análisis de la especificación. Cada duda incluye la respuesta del usuario y la decisión final que se refleja en los documentos funcional y técnico.

---

## 1. Dudas Funcionales (Resueltas)

### DF-01: Periodicidad del presupuesto

| Duda | Decisión |
|---|---|
| ¿El presupuesto es fijo o variable por mes? | **Variable.** Presupuesto mensual proyectado con posibilidad de ajustar variaciones diarias/mensuales. Se mantiene diferencia entre presupuestado y real. |

### DF-02: Tratamiento de ingresos extraordinarios

| Duda | Decisión |
|---|---|
| ¿Los ingresos extraordinarios van en el mismo KPI o separados? | **Separados por fuente.** Múltiples fuentes de ingreso (recurrentes y variables), cada una con su propio KPI, más un KPI consolidado. Se debe poder definir qué ingreso cubre qué gasto y el período de afectación (quincenal). |

### DF-03: Medios de pago disponibles

| Duda | Decisión |
|---|---|
| ¿Qué medios de pago incluir? | **Colombianos:** Efectivo, Transferencia bancaria, Llave, Nequi, Daviplata, Tarjeta débito, Tarjeta crédito, PayPal. |

### DF-04: Alcance del CRM de ZyntraPOS

| Duda | Decisión |
|---|---|
| ¿Solo prospectos o también clientes? | **Ambos.** Prospectos (preventa) y clientes activos/inactivos con indicador de recurrencia. Los activos alimentan MRR. |

### DF-05: Seguimiento de objetivos - ¿qué métricas?

| Duda | Decisión |
|---|---|
| ¿Cuáles objetivos concretos? | **Configurables.** El usuario debe poder crear objetivos basados en datos del sistema y tener opciones disponibles para crear nuevos. |

### DF-06: Umbrales del semáforo de objetivos

| Duda | Decisión |
|---|---|
| ¿Configurables o fijos? | **Configurables.** Panel de configuración para ajustar umbrales Verde/Amarillo/Rojo. |

### DF-07: Agenda semanal - ¿registro histórico o planificación?

| Duda | Decisión |
|---|---|
| ¿Planificar o registrar? | **Planificador** con opción de marcar tareas completadas, agregar tareas adicionales y definir tareas recurrentes. |

### DF-08: Periodicidad de registro de indicadores personales

| Duda | Decisión |
|---|---|
| ¿Diario o semanal? | **Diario.** Permitir agregar nuevos indicadores personalizados, marcar completado fácilmente y crear alertas/notificaciones para recordar. |

### DF-09: Manejo de deudas en el flujo de caja

| Duda | Decisión |
|---|---|
| ¿Total agregado o desglosado? | **Individual.** Permitir definir deuda con tasa, cuota fija o variable, registrar pagos efectuados, corregir manualmente cuando el cobro real difiera del calculado (seguros, gastos adicionales) y recalcular la siguiente iteración. |

### DF-10: Abonos extraordinarios sin deuda

| Duda | Decisión |
|---|---|
| ¿Forzosamente a deuda o también a ahorro? | **Opciones separadas.** Abonos individuales por deuda. Crear módulos independientes para ahorro (metas) e inversiones (con rentabilidad actualizable). |

---

## 2. Dudas Técnicas (Resueltas)

### DT-01: Límite de fórmulas y rendimiento

| Duda | Decisión |
|---|---|
| ¿Rangos completos o acotados? | **Acotados.** Tablas de año actual. Queda descartado Google Sheets (migración a web app). |

### DT-02: Apps Script - Tiempo de ejecución

| Duda | Decisión |
|---|---|
| ¿Límite de 6 min? | **No aplica.** Se reemplaza por Jobs en Laravel/NestJS con colas Redis. |

### DT-03: Google Forms vs Apps Script UI para registro

| Duda | Decisión |
|---|---|
| ¿Forms, Script UI o ambos? | **Ninguno.** Se desarrolla aplicación web con Laravel + React/Inertia. Interfaz responsive desde cualquier dispositivo. |

### DT-04: Mecanismo de proyección de flujo de caja

| Duda | Decisión |
|---|---|
| ¿Solo real o también supuestos? | **Ambos.** Sección de supuestos para estimaciones futuras combinada con datos reales. |

### DT-05: Comparación Bola de Nieve vs Avalancha

| Duda | Decisión |
|---|---|
| ¿Fórmulas o script en Sheets? | **Lógica de negocio en backend.** Servicio dedicado en Laravel/NestJS que calcula ambas estrategias. |

### DT-06: Looker Studio - ¿Sí o no?

| Duda | Decisión |
|---|---|
| ¿Integrar o descartar? | **Descartado.** Desarrollo de dashboard propio con Chart.js. |

### DT-07: Reporte PDF - Presentación

| Duda | Decisión |
|---|---|
| ¿Template Google Docs o programático? | **Template propio de la aplicación.** Uso de Laravel DomPDF con diseño personalizado. |

### DT-08: Copia de seguridad diferencial vs completa

| Duda | Decisión |
|---|---|
| ¿Copia de datos o archivo completo? | **Respaldo de BD + GitHub.** Backup diario de base de datos y versionado del código. |

### DT-09: Manejo de errores en scripts

| Duda | Decisión |
|---|---|
| ¿Logging? | **Sí.** Try/catch con logging estructurado y notificaciones al usuario si un Job crítico falla. |

### DT-10: Zona horaria y formato de fechas

| Duda | Decisión |
|---|---|
| ¿Qué zona horaria? | **UTC-5 (Colombia).** Formato dd/mm/aaaa. Configuración en `config/app.php` y timezone por usuario. |

---

## 3. Decisiones Arquitectónicas Clave

| Decisión | Opción seleccionada | Alternativa descartada |
|---|---|---|---|
| Plataforma | **Laravel + Inertia + React** | Google Sheets + Apps Script |
| Base de datos | **MySQL (Hostinger)** | PostgreSQL, Google Sheets |
| Frontend | **React + Inertia.js + Tailwind** | Google Forms, Livewire |
| Reportes | **Laravel DomPDF (template propio)** | Google Docs API |
| Gráficos | **Chart.js** | Looker Studio |
| Colas/Tareas | **Database queue + cron (Hostinger)** | Redis (si no disponible en el plan) |
| Respaldo | **Backup BD + GitHub** | Google Drive copy |
| Hosting | **Hostinger (Business/Cloud)** | VPS, Forge |

---

## 4. Próximos pasos

1. ✅ Dudas resueltas.
2. ✅ Documentos actualizados.
3. Iniciar implementación: Fase 1 - Setup del proyecto Laravel con Inertia + React + Tailwind.
4. El proyecto se desplegará en Hostinger (plan Business o Cloud) con MySQL.
