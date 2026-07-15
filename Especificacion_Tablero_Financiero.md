# Especificación Funcional y Técnica - Tablero Financiero Personal

## Objetivo

Construir un tablero financiero en para gestionar
presupuesto, flujo de caja, deudas, patrimonio, objetivos financieros y
seguimiento del proyecto ZyntraPOS desde agosto de 2026 hasta diciembre
de 2027.

## Objetivos funcionales

- Centralizar toda la información financiera.
- Proyectar flujo de caja mensual.
- Hacer seguimiento a reducción de deuda.
- Medir avance de objetivos financieros.
- Relacionar ingresos extraordinarios (ZyntraPOS y consultorías) con
  amortización de deuda.
- Mostrar indicadores visuales para facilitar decisiones.

## Hojas

### 1. Dashboard

KPIs: - Ingreso mensual - Gastos del mes - Flujo disponible - Total
deuda - Patrimonio neto - % avance hacia objetivo - Clientes ZyntraPOS -
Ingreso recurrente mensual Gráficos: - Evolución deuda - Distribución de
gastos - Flujo de caja - Ingreso vs gasto - Patrimonio

### 2. Presupuesto

Columnas: - Categoría - Presupuesto - Valor real - Diferencia
Categorías: - Salario - Ingresos extra - Arriendo (750000) - Servicios -
Alimentación personal (500000) - Gimnasio (90000) - Transporte - Hijos -
Otros

### 3. Registro de movimientos

Campos: - Fecha - Tipo (Ingreso/Gasto) - Categoría - Descripción -
Valor - Medio de pago - Observaciones

### 4. Flujo de caja

Proyección mensual: - Saldo inicial - Ingresos - Gastos - Pago deuda -
Abonos extraordinarios - Saldo final

### 5. Plan de deudas

Campos: - Acreedor - Saldo inicial - Tasa - Cuota - Pago
extraordinario - Saldo proyectado Comparar estrategia Bola de Nieve vs
Avalancha.

### 6. Objetivos

Metas mensuales, trimestrales y anuales. Semáforo: - Verde - Amarillo -
Rojo

### 7. ZyntraPOS

CRM simple: - Prospecto - Estado - Valor licencia - Soporte mensual -
Fecha seguimiento - Próxima acción

### 8. Agenda semanal

Bloques: - Trabajo - Familia - Gimnasio - ZyntraPOS - Descanso

### 9. Indicadores personales

- Horas sueño
- Días gimnasio
- Horas ZyntraPOS
- Tiempo con hijos
- Estado de ánimo

## Automatizaciones

- SUMIFS para presupuestos.
- QUERY/FILTER para reportes.
- Validaciones de datos.
- Listas desplegables.
- Formato condicional.
- SPARKLINE.
- Tablas dinámicas.
- Gráficos dinámicos.

## Arquitectura lógica

Registro de movimientos -\> Presupuesto -\> Flujo de caja -\> Dashboard
Registro de pagos -\> Plan de deudas -\> Dashboard CRM ZyntraPOS -\>
Dashboard Indicadores personales -\> Dashboard

## Tecnologías

- Google Sheets
- Apps Script
- Looker Studio (opcional)
- Google Forms (registro rápido)

## Apps Script sugeridos

- Registrar movimiento.
- Crear respaldo mensual.
- Enviar recordatorios.
- Actualizar dashboard.
- Generar reporte PDF mensual.

## Indicadores

- Ahorro mensual
- \% deuda pagada
- Flujo libre
- Liquidez
- Patrimonio
- Clientes activos
- MRR
- Horas invertidas en ZyntraPOS

## Roadmap

Fase 1: estructura. Fase 2: fórmulas. Fase 3: dashboard. Fase 4:
automatizaciones. Fase 5: reportes. Fase 6: optimización.
