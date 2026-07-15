# Documento Funcional - DashFlow

**Versión:** 2.0  
**Fecha:** Julio 2026  
**Proyecto:** DashFlow - Tablero Financiero Personal

---

## 1. Objetivo del Documento

Especificar los requerimientos funcionales y no funcionales, historias de usuario y casos de uso para la construcción del Tablero Financiero Personal, desde agosto de 2026 hasta diciembre de 2027.

---

## 2. Alcance

Sistema web para centralizar información financiera personal, permitiendo gestionar múltiples fuentes de ingreso (recurrentes y variables), proyectar flujo de caja mensual, hacer seguimiento a reducción de deuda, registrar inversiones, medir avance de objetivos financieros, gestionar pipeline de ventas de ZyntraPOS, organizar agenda semanal y registrar indicadores personales.

---

## 3. Requerimientos Funcionales

### RF-01: Dashboard de Indicadores
| ID | RF-01 |
|---|---|
| **Nombre** | Dashboard de KPIs y gráficos |
| **Descripción** | El sistema debe mostrar un panel principal con KPIs y gráficos dinámicos. |
| **KPIs** | Ingreso mensual (por fuente y total), Gastos del mes, Flujo disponible, Total deuda, Patrimonio neto, % avance hacia objetivo, Clientes ZyntraPOS, MRR, Rentabilidad de inversiones |
| **Gráficos** | Evolución deuda, Distribución de gastos, Flujo de caja, Ingreso vs gasto, Patrimonio, Composición de ingresos por fuente |

### RF-02: Gestión de Presupuesto
| ID | RF-02 |
|---|---|
| **Nombre** | Presupuesto mensual por categorías |
| **Descripción** | El sistema debe permitir definir un presupuesto mensual proyectado por categoría, con capacidad de ajustar variaciones diarias/mensuales. Debe mostrar la diferencia entre lo presupuestado y lo real. |
| **Categorías base** | Salario, Ingresos extra, Arriendo (750.000), Servicios, Alimentación personal (500.000), Gimnasio (90.000), Transporte, Hijos, Otros |

### RF-03: Múltiples Fuentes de Ingreso
| ID | RF-03 |
|---|---|
| **Nombre** | Gestión de fuentes de ingreso |
| **Descripción** | El sistema debe permitir definir múltiples fuentes de ingreso, cada una con: nombre, tipo (recurrente/variable), valor (para recurrentes), periodicidad y período de afectación (ej: quincena 1-15, quincena 16-31). El dashboard debe mostrar KPIs por fuente y consolidado. |
| **Asignación** | El usuario debe poder definir qué fuente de ingreso cubre qué categoría de gasto. |

### RF-04: Registro de Movimientos
| ID | RF-04 |
|---|---|
| **Nombre** | Registro de ingresos y gastos |
| **Descripción** | El sistema debe permitir registrar cada movimiento financiero con: fecha, tipo (Ingreso/Gasto), categoría, fuente de ingreso asociada, descripción, valor, medio de pago, observaciones. |
| **Medios de pago** | Efectivo, Transferencia bancaria, Llave, Nequi, Daviplata, Tarjeta débito, Tarjeta crédito, PayPal |

### RF-05: Proyección de Flujo de Caja
| ID | RF-05 |
|---|---|
| **Nombre** | Flujo de caja proyectado |
| **Descripción** | El sistema debe proyectar mes a mes combinando datos reales (pasado) y supuestos (futuro): saldo inicial, ingresos por fuente, gastos, pago de deuda, abonos extraordinarios y saldo final. Debe incluir una sección de "Supuestos" para estimaciones futuras. |

### RF-06: Plan de Deudas
| ID | RF-06 |
|---|---|
| **Nombre** | Gestión y estrategias de pago de deuda |
| **Descripción** | El sistema debe permitir registrar deudas con: acreedor, saldo inicial, saldo actual, tasa de interés, cuota mensual, tipo de cuota (fija/variable), pagos efectuados. Debe permitir corregir manualmente el saldo cuando la cuota real difiera de la calculada (ej: seguros, gastos adicionales). Debe recalcular la proyección para la siguiente iteración y comparar estrategias Bola de Nieve vs Avalancha. |
| **Abonos** | Permitir abonos individuales por deuda. |

### RF-07: Inversiones
| ID | RF-07 |
|---|---|
| **Nombre** | Registro de inversiones |
| **Descripción** | El sistema debe permitir registrar inversiones con: nombre, tipo, monto inicial, porcentaje de rendimiento estimado, y permitir actualizar el saldo en el tiempo. Debe mostrar rentabilidad en el dashboard. |

### RF-08: Ahorro
| ID | RF-08 |
|---|---|
| **Nombre** | Metas de ahorro |
| **Descripción** | El sistema debe permitir definir metas de ahorro con monto objetivo, fecha meta y registrar abonos periódicos. Sección independiente de deudas e inversiones. |

### RF-09: Objetivos Financieros
| ID | RF-09 |
|---|---|
| **Nombre** | Seguimiento de metas configurables |
| **Descripción** | El sistema debe permitir crear objetivos financieros dinámicos basados en datos del sistema (ahorro mensual, reducción de deuda, incremento de patrimonio, clientes nuevos ZyntraPOS, etc.). El usuario debe poder crear nuevos objetivos. Semáforo con umbrales configurables (Verde/Amarillo/Rojo). |

### RF-10: CRM de ZyntraPOS
| ID | RF-10 |
|---|---|
| **Nombre** | CRM de prospectos y clientes ZyntraPOS |
| **Descripción** | El sistema debe incluir CRM con: prospecto (preventa) y clientes activos/inactivos, con indicador de recurrencia. Campos: nombre, tipo (prospecto/cliente), estado, valor licencia, soporte mensual, fecha de seguimiento, próxima acción. Los clientes activos alimentan el MRR. |

### RF-11: Agenda Semanal
| ID | RF-11 |
|---|---|
| **Nombre** | Planificador semanal con tareas |
| **Descripción** | El sistema debe permitir planificar la semana en bloques (Trabajo, Familia, Gimnasio, ZyntraPOS, Descanso), con opción de marcar tareas como completadas, agregar tareas adicionales y definir tareas recurrentes. |

### RF-12: Indicadores Personales
| ID | RF-12 |
|---|---|
| **Nombre** | Seguimiento diario de hábitos |
| **Descripción** | El sistema debe permitir el registro diario de: horas de sueño, días de gimnasio, horas ZyntraPOS, tiempo con hijos, estado de ánimo (1-5). Debe permitir agregar nuevos indicadores personalizados, marcar completado fácilmente y generar alertas/notificaciones para recordar el registro. |

### RF-13: Automatizaciones
| ID | RF-13 |
|---|---|
| **Nombre** | Automatización de procesos |
| **Descripción** | El sistema debe incluir: notificaciones y recordatorios programados (correo/in-app), generación de reporte PDF mensual con dashboard resumido, flujo de caja y avance de objetivos, respaldo de base de datos y control de versiones (GitHub). |

### RF-14: Reportes
| ID | RF-14 |
|---|---|
| **Nombre** | Generación de reportes |
| **Descripción** | El sistema debe generar reportes visuales y exportables (PDF, CSV) con gráficos dinámicos, tablas y resumen ejecutivo mensual. |

### RF-15: Panel de Configuración
| ID | RF-15 |
|---|---|
| **Nombre** | Configuración del sistema |
| **Descripción** | El sistema debe tener un panel de configuración para: umbrales de semáforo, categorías de presupuesto, medios de pago, tipos de ingreso, indicadores personales y preferencias generales. |

---

## 4. Requerimientos No Funcionales

| ID | Nombre | Descripción |
|---|---|---|
| **RNF-01** | Disponibilidad | El sistema debe estar disponible 24/7 con tiempo de actividad objetivo >99.5%. |
| **RNF-02** | Mantenibilidad | Código fuente documentado y versionado en GitHub. |
| **RNF-03** | Usabilidad | Interfaz responsive, operable desde celular y escritorio sin curva de aprendizaje pronunciada. |
| **RNF-04** | Portabilidad | Los datos deben poder exportarse a CSV/Excel en cualquier momento. |
| **RNF-05** | Seguridad | Autenticación segura, cifrado de datos sensibles, protección CSRF, buenas prácticas OWASP. |
| **RNF-06** | Performance | Tiempo de carga de dashboard < 3 segundos. Optimización de consultas a base de datos. |
| **RNF-07** | Respaldo | Backup automático diario de base de datos + respaldo en GitHub. |

---

## 5. Historias de Usuario

### HU-01: Visión general financiera
> **Como** usuario del tablero,  
> **Quiero** ver en una sola pantalla mis KPIs principales y gráficos,  
> **Para** tomar decisiones rápidas sobre mis finanzas mensuales.  
> **Criterios de aceptación:**  
> - Los KPIs se actualizan automáticamente al registrar movimientos.  
> - Los gráficos reflejan la información del periodo seleccionado.  
> - El dashboard carga en menos de 3 segundos.

### HU-02: Registrar un gasto rápido
> **Como** usuario,  
> **Quiero** registrar un gasto desde el celular en menos de 30 segundos,  
> **Para** no olvidar movimientos cotidianos.  
> **Criterios de aceptación:**  
> - La interfaz es responsive y funciona bien en móvil.  
> - El gasto se refleja en presupuesto y dashboard inmediatamente.  
> - Puedo seleccionar categoría y fuente de ingreso asociada.

### HU-03: Gestionar fuentes de ingreso
> **Como** usuario,  
> **Quiero** definir múltiples fuentes de ingreso con su tipo (recurrente/variable) y período de afectación,  
> **Para** tener claridad de qué dinero entra, cuándo y cómo se distribuye en mis gastos.  
> **Criterios de aceptación:**  
> - Puedo crear fuentes de ingreso recurrentes (monto fijo mensual) y variables.  
> - Puedo asignar qué fuente cubre qué categoría de gasto.  
> - El dashboard muestra KPIs por fuente y consolidado.

### HU-04: Comparar presupuesto vs real
> **Como** usuario,  
> **Quiero** ver en cada categoría la diferencia entre lo presupuestado y lo gastado,  
> **Para** identificar desviaciones y ajustar mi gasto.  
> **Criterios de aceptación:**  
> - La diferencia se calcula automáticamente.  
> - Las categorías con sobrecosto se resaltan visualmente.  
> - El presupuesto es ajustable mensualmente.

### HU-05: Proyectar flujo de caja
> **Como** usuario,  
> **Quiero** ver mi flujo de caja proyectado a 6-12 meses,  
> **Para** anticipar meses de déficit y tomar acciones preventivas.  
> **Criterios de aceptación:**  
> - Combina datos reales (pasado) con supuestos (futuro).  
> - Los abonos extraordinarios se pueden ingresar como escenario.  
> - Se puede ajustar la proyección manualmente.

### HU-06: Gestionar deudas con cuotas reales
> **Como** usuario,  
> **Quiero** registrar mis deudas con tasa de interés y cuota, pero poder corregir manualmente cuando la cuota real no coincide con el cálculo,  
> **Para** tener un saldo preciso aunque la entidad financiera agregue cargos no informados.  
> **Criterios de aceptación:**  
> - Puedo corregir manualmente el saldo después de cada pago.  
> - El sistema recalcula la proyección para la siguiente cuota.  
> - Puedo hacer abonos extraordinarios a deudas individuales.

### HU-07: Evaluar estrategia de pago de deudas
> **Como** usuario,  
> **Quiero** comparar las estrategias Bola de Nieve vs Avalancha,  
> **Para** elegir la que minimice el tiempo o el costo total de la deuda.  
> **Criterios de aceptación:**  
> - Cada estrategia muestra saldo proyectado mes a mes.  
> - Se indica cuál estrategia es óptima según el criterio seleccionado.

### HU-08: Registrar inversiones y ver rentabilidad
> **Como** usuario,  
> **Quiero** registrar mis inversiones y actualizar su saldo periódicamente,  
> **Para** ver su rentabilidad en el dashboard y tener una visión completa de mi patrimonio.  
> **Criterios de aceptación:**  
> - Puedo crear inversiones con monto inicial y rendimiento estimado.  
> - Puedo actualizar el saldo manualmente.  
> - La rentabilidad se muestra en el dashboard.

### HU-09: Hacer seguimiento a objetivos configurables
> **Como** usuario,  
> **Quiero** definir metas financieras basadas en mis datos y crear nuevas cuando lo necesite,  
> **Para** mantenerme motivado y corregir el rumbo si voy atrasado.  
> **Criterios de aceptación:**  
> - Puedo crear objetivos basados en métricas del sistema.  
> - Los umbrales del semáforo son configurables.  
> - El semáforo cambia automáticamente según el % de avance.

### HU-10: Gestionar pipeline de ZyntraPOS (prospectos + clientes)
> **Como** usuario,  
> **Quiero** llevar un registro de prospectos y clientes activos con su estado de recurrencia,  
> **Para** no perder oportunidades y proyectar MRR con precisión.  
> **Criterios de aceptación:**  
> - Distingue entre prospectos y clientes activos/inactivos.  
> - Los clientes recurrentes alimentan el MRR.  
> - Cada registro tiene fecha de próxima acción.

### HU-11: Planificar semana con tareas
> **Como** usuario,  
> **Quiero** planificar mi semana con bloques de tiempo y marcar tareas como completadas,  
> **Para** organizar mejor mi tiempo entre trabajo, familia, gimnasio y ZyntraPOS.  
> **Criterios de aceptación:**  
> - Puedo marcar tareas como completadas.  
> - Puedo agregar tareas adicionales.  
> - Puedo definir tareas recurrentes.

### HU-12: Registrar hábitos diarios
> **Como** usuario,  
> **Quiero** registrar mis indicadores personales a diario y recibir recordatorios,  
> **Para** mantener consistencia en mis hábitos y ver mi evolución en el tiempo.  
> **Criterios de aceptación:**  
> - Registro diario con un clic para hábitos comunes.  
> - Puedo agregar nuevos indicadores personalizados.  
> - Recibo notificaciones si no he registrado el día.

### HU-13: Recibir recordatorios automáticos
> **Como** usuario,  
> **Quiero** recibir recordatorios para registrar movimientos y revisar el presupuesto,  
> **Para** mantener el tablero actualizado sin depender de mi memoria.  
> **Criterios de aceptación:**  
> - Recordatorio semanal programado.  
> - Incluye resumen de gastos de la semana.

### HU-14: Generar reporte PDF mensual
> **Como** usuario,  
> **Quiero** generar un reporte PDF mensual con los principales indicadores,  
> **Para** revisarlo sin conexión o compartirlo con mi asesor financiero.  
> **Criterios de aceptación:**  
> - El PDF incluye dashboard resumido, flujo de caja y avance de objetivos.  
> - Se puede generar con un solo clic.  
> - Diseño profesional con template propio.

### HU-15: Configurar el sistema
> **Como** usuario,  
> **Quiero** tener un panel donde pueda ajustar umbrales, categorías y preferencias,  
> **Para** adaptar el sistema a mis necesidades cambiantes.  
> **Criterios de aceptación:**  
> - Umbrales de semáforo configurables.  
> - Categorías de gasto editables.  
> - Indicadores personales personalizables.

---

## 6. Casos de Uso

### CU-01: Registrar movimiento financiero

| Elemento | Detalle |
|---|---|
| **Actor** | Usuario |
| **Precondición** | El usuario está autenticado en la aplicación. |
| **Flujo principal** | 1. El usuario accede al formulario de registro. 2. Selecciona tipo (Ingreso/Gasto). 3. Selecciona categoría. 4. Selecciona fuente de ingreso asociada (si aplica). 5. Ingresa descripción, valor, medio de pago y observaciones. 6. Confirma el registro. 7. El sistema guarda el movimiento y actualiza presupuesto, flujo de caja y dashboard. |
| **Flujo alterno** | 6a. Si el valor excede el presupuesto de la categoría, el sistema muestra una alerta visual antes de confirmar. |
| **Postcondición** | El movimiento queda registrado y los indicadores se actualizan en tiempo real. |

### CU-02: Definir fuente de ingreso

| Elemento | Detalle |
|---|---|
| **Actor** | Usuario |
| **Precondición** | El usuario está autenticado. |
| **Flujo principal** | 1. El usuario accede a "Fuentes de ingreso". 2. Ingresa nombre de la fuente. 3. Selecciona tipo (Recurrente/Variable). 4. Si es recurrente, ingresa monto y periodicidad. 5. Define período de afectación (fechas inicio/fin). 6. Asigna categorías de gasto que cubre esta fuente. 7. Guarda. |
| **Postcondición** | La fuente queda disponible para asociar a movimientos y alimenta los KPIs del dashboard. |

### CU-03: Gestionar deuda con corrección manual

| Elemento | Detalle |
|---|---|
| **Actor** | Usuario |
| **Precondición** | Existe una deuda registrada. |
| **Flujo principal** | 1. El usuario abre el detalle de la deuda. 2. El sistema muestra saldo actual, cuota calculada y proyección. 3. El usuario registra el pago del mes. 4. Si el valor pagado difiere del calculado, el usuario ingresa el valor real. 5. El sistema recalcula el saldo restante y ajusta la proyección futura. 6. El sistema registra la diferencia para análisis. |
| **Postcondición** | El saldo de la deuda se actualiza con el valor real pagado. |

### CU-04: Comparar estrategias de pago de deuda

| Elemento | Detalle |
|---|---|
| **Actor** | Usuario |
| **Precondición** | Existen deudas registradas. |
| **Flujo principal** | 1. El usuario abre "Estrategias de pago". 2. El sistema calcula la proyección para Bola de Nieve y Avalancha. 3. El usuario compara tiempo total y costo total. 4. Selecciona la estrategia preferida. 5. El sistema ajusta los pagos proyectados según la estrategia. |
| **Postcondición** | El plan de pagos queda definido. |

### CU-05: Registrar abono a inversión

| Elemento | Detalle |
|---|---|
| **Actor** | Usuario |
| **Precondición** | Existe una inversión registrada. |
| **Flujo principal** | 1. El usuario abre la inversión. 2. Ingresa el nuevo saldo o monto de abono. 3. El sistema calcula la rentabilidad acumulada. 4. Actualiza el dashboard con el nuevo valor patrimonial. |
| **Postcondición** | El patrimonio y rentabilidad se actualizan. |

### CU-06: Crear objetivo financiero

| Elemento | Detalle |
|---|---|
| **Actor** | Usuario |
| **Precondición** | Existen datos financieros en el sistema. |
| **Flujo principal** | 1. El usuario accede a "Objetivos". 2. Selecciona "Crear objetivo". 3. Elige una métrica base del sistema (ahorro, deuda, patrimonio, clientes, etc.). 4. Define meta, período y umbrales de semáforo. 5. Guarda. 6. El sistema comienza a tracking automático. |
| **Postcondición** | El objetivo aparece en el dashboard con seguimiento automático. |

### CU-07: Planificar semana

| Elemento | Detalle |
|---|---|
| **Actor** | Usuario |
| **Precondición** | El usuario está autenticado. |
| **Flujo principal** | 1. El usuario abre la agenda semanal. 2. Agrega bloques de tiempo (Trabajo, Familia, Gimnasio, ZyntraPOS, Descanso). 3. Define tareas específicas dentro de cada bloque. 4. Marca tareas como completadas durante la semana. 5. Las tareas recurrentes se copian automáticamente a la siguiente semana. |
| **Postcondición** | La agenda queda planificada y se puede hacer seguimiento. |

### CU-08: Registrar indicador personal diario

| Elemento | Detalle |
|---|---|
| **Actor** | Usuario |
| **Precondición** | El usuario está autenticado. |
| **Flujo principal** | 1. El usuario abre "Indicadores personales". 2. Ve la lista de indicadores del día. 3. Marca con un clic los hábitos cumplidos (ej: gimnasio). 4. Ingresa valores numéricos (ej: horas de sueño). 5. Selecciona estado de ánimo. 6. El sistema guarda y muestra racha de cumplimiento. |
| **Flujo alterno** | 3a. El sistema envía una notificación si el usuario no ha registrado antes de cierta hora. |
| **Postcondición** | El registro del día queda completo. |

### CU-09: Generar reporte PDF mensual

| Elemento | Detalle |
|---|---|
| **Actor** | Usuario |
| **Precondición** | Existe información registrada en el mes. |
| **Flujo principal** | 1. El usuario hace clic en "Generar reporte mensual". 2. El sistema compila dashboard, flujo de caja y objetivos del mes. 3. Genera un PDF con template propio. 4. Descarga el archivo o lo envía por correo. 5. Muestra mensaje de confirmación. |
| **Postcondición** | El PDF queda disponible para descarga. |

### CU-10: Configurar umbrales del sistema

| Elemento | Detalle |
|---|---|
| **Actor** | Usuario |
| **Precondición** | El usuario está autenticado. |
| **Flujo principal** | 1. El usuario accede al panel de configuración. 2. Modifica umbrales del semáforo. 3. Agrega/edita/elimina categorías de gasto. 4. Agrega/edita/elimina medios de pago. 5. Agrega/edita/elimina indicadores personales. 6. Guarda cambios. |
| **Postcondición** | Las configuraciones se aplican en todo el sistema. |

---

## 7. Reglas de Negocio

| ID | Regla |
|---|---|
| **RN-01** | Un movimiento de tipo "Gasto" no puede tener un valor mayor al saldo de la fuente de ingreso asociada (alerta, no bloqueo). |
| **RN-02** | El pago de deuda no puede exceder el flujo disponible del mes. |
| **RN-03** | El semáforo de objetivos se calcula con umbrales configurables desde el panel de configuración. Valores por defecto: Verde ≥80%, Amarillo 50-79%, Rojo <50%. |
| **RN-04** | Las categorías de presupuesto son editables desde configuración. |
| **RN-05** | El saldo final del mes se convierte en saldo inicial del mes siguiente. |
| **RN-06** | Las fuentes de ingreso recurrentes generan automáticamente movimientos en sus fechas de período. |
| **RN-07** | La corrección manual de una cuota de deuda recalcula automáticamente la proyección restante. |
| **RN-08** | Los clientes activos recurrentes de ZyntraPOS se contabilizan automáticamente en el MRR. |

---

## 8. Glosario

| Término | Definición |
|---|---|
| **MRR** | Monthly Recurring Revenue - Ingreso recurrente mensual |
| **KPI** | Key Performance Indicator - Indicador clave de rendimiento |
| **Flujo disponible** | Ingresos - Gastos - Pago de deuda |
| **Bola de Nieve** | Estrategia de pago: pagar primero la deuda más pequeña |
| **Avalancha** | Estrategia de pago: pagar primero la deuda con mayor tasa de interés |
| **Patrimonio neto** | Activos (efectivo + inversiones) - Pasivos (deudas) |
| **Fuente de ingreso** | Origen del dinero (salario, consultoría, ZyntraPOS, etc.) |
| **Período de afectación** | Rango de fechas en que una fuente de ingreso cubre gastos específicos |
