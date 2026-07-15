<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <style>
        body { font-family: sans-serif; font-size: 11px; color: #333; }
        h1 { font-size: 18px; margin-bottom: 4px; }
        h2 { font-size: 14px; margin-top: 20px; border-bottom: 2px solid #2563eb; padding-bottom: 4px; }
        .meta { color: #666; margin-bottom: 16px; font-size: 10px; }
        table { width: 100%; border-collapse: collapse; margin-top: 8px; }
        th { background: #2563eb; color: white; padding: 6px 8px; text-align: left; font-size: 10px; }
        td { padding: 5px 8px; border-bottom: 1px solid #ddd; }
        tr:nth-child(even) td { background: #f9fafb; }
        .kpi-grid { display: flex; gap: 12px; margin: 12px 0; }
        .kpi { flex: 1; padding: 10px; border-radius: 6px; text-align: center; }
        .kpi.income { background: #d1fae5; border: 1px solid #059669; }
        .kpi.expense { background: #fee2e2; border: 1px solid #dc2626; }
        .kpi.balance { background: #e0e7ff; border: 1px solid #4f46e5; }
        .kpi .value { font-size: 16px; font-weight: bold; margin-top: 4px; }
        .text-right { text-align: right; }
        .footer { margin-top: 24px; font-size: 9px; color: #999; text-align: center; border-top: 1px solid #ddd; padding-top: 8px; }
    </style>
</head>
<body>
    <h1>Reporte Financiero Mensual</h1>
    <div class="meta">
        <strong>{{ $user }}</strong> &mdash; {{ $month }}<br>
        Generado el {{ $generated_at }}
    </div>

    <div class="kpi-grid">
        <div class="kpi income">
            <div>Ingresos</div>
            <div class="value">{{ number_format($income_total, 0, ',', '.') }}</div>
        </div>
        <div class="kpi expense">
            <div>Gastos</div>
            <div class="value">{{ number_format($expense_total, 0, ',', '.') }}</div>
        </div>
        <div class="kpi balance">
            <div>Balance</div>
            <div class="value">{{ number_format($balance, 0, ',', '.') }}</div>
        </div>
    </div>

    <h2>Ingresos vs Gastos</h2>
    <table>
        <tr><th>Concepto</th><th class="text-right">Valor</th></tr>
        <tr><td>Total Ingresos</td><td class="text-right">{{ number_format($income_total, 0, ',', '.') }}</td></tr>
        <tr><td>Total Gastos</td><td class="text-right">{{ number_format($expense_total, 0, ',', '.') }}</td></tr>
        <tr><td><strong>Balance</strong></td><td class="text-right"><strong>{{ number_format($balance, 0, ',', '.') }}</strong></td></tr>
    </table>

    <h2>Gastos por Categoría</h2>
    <table>
        <tr><th>Categoría</th><th class="text-right">Total</th></tr>
        @forelse($by_category as $category => $data)
            <tr>
                <td>{{ $category }}</td>
                <td class="text-right">{{ number_format($data['total'], 0, ',', '.') }}</td>
            </tr>
        @empty
            <tr><td colspan="2">No hay movimientos registrados.</td></tr>
        @endforelse
    </table>

    <h2>Deudas</h2>
    <table>
        <tr><th>Concepto</th><th class="text-right">Valor</th></tr>
        <tr><td>Total Deuda</td><td class="text-right">{{ number_format($total_debt, 0, ',', '.') }}</td></tr>
    </table>

    <h2>Metas de Ahorro</h2>
    <table>
        <tr><th>Meta</th><th class="text-right">Meta</th><th class="text-right">Actual</th><th class="text-right">Progreso</th></tr>
        @forelse($savings as $saving)
            <tr>
                <td>{{ $saving->name }}</td>
                <td class="text-right">{{ number_format($saving->target_amount, 0, ',', '.') }}</td>
                <td class="text-right">{{ number_format($saving->current_amount, 0, ',', '.') }}</td>
                <td class="text-right">{{ $saving->target_amount > 0 ? round(($saving->current_amount / $saving->target_amount) * 100) : 0 }}%</td>
            </tr>
        @empty
            <tr><td colspan="4">No hay metas de ahorro registradas.</td></tr>
        @endforelse
    </table>

    <h2>Movimientos del Mes</h2>
    <table>
        <tr><th>Fecha</th><th>Tipo</th><th>Categoría</th><th>Descripción</th><th class="text-right">Valor</th></tr>
        @forelse($movements as $movement)
            <tr>
                <td>{{ $movement->movement_date->format('d/m/Y') }}</td>
                <td>{{ $movement->type === 'income' ? 'Ingreso' : 'Gasto' }}</td>
                <td>{{ $movement->category?->name ?? '-' }}</td>
                <td>{{ $movement->description }}</td>
                <td class="text-right">{{ number_format($movement->amount, 0, ',', '.') }}</td>
            </tr>
        @empty
            <tr><td colspan="5">No hay movimientos en este período.</td></tr>
        @endforelse
    </table>

    <div class="footer">
        DashFlow &mdash; Tablero Financiero Personal &mdash; {{ $generated_at }}
    </div>
</body>
</html>
