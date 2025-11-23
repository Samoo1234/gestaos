import type { ServiceOrder } from '../types';

export function printOS(os: ServiceOrder) {
    const translateStatus = (status: string): string => {
        const translations: Record<string, string> = {
            'Pending': 'Pendente',
            'In Analysis': 'Em Análise',
            'Approved': 'Aprovado',
            'In Progress': 'Em Andamento',
            'Finished': 'Finalizado',
            'Cancelled': 'Cancelado'
        };
        return translations[status] || status;
    };

    const translatePriority = (priority: string): string => {
        const translations: Record<string, string> = {
            'Low': 'Baixa',
            'Medium': 'Média',
            'High': 'Alta'
        };
        return translations[priority] || priority;
    };

    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const html = `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>OS #${os.id} - GestaOS</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: Arial, sans-serif;
            padding: 20mm;
            color: #000;
            background: #fff;
        }

        @page {
            size: A4;
            margin: 15mm;
        }

        @media print {
            body {
                padding: 0;
            }
        }

        .header {
            display: flex;
            justify-content: space-between;
            margin-bottom: 20px;
            padding-bottom: 15px;
            border-bottom: 3px solid #333;
        }

        .header-left h1 {
            font-size: 32px;
            color: #2563eb;
            margin-bottom: 5px;
        }

        .header-left p {
            font-size: 12px;
            color: #666;
        }

        .header-right {
            text-align: right;
        }

        .os-number {
            font-size: 28px;
            font-weight: bold;
            color: #333;
        }

        .date-info {
            font-size: 12px;
            color: #666;
            margin-top: 5px;
        }

        .section {
            margin: 20px 0;
            page-break-inside: avoid;
        }

        .section-title {
            font-size: 14px;
            font-weight: bold;
            text-transform: uppercase;
            background: #f3f4f6;
            padding: 8px 12px;
            border-left: 4px solid #2563eb;
            margin-bottom: 12px;
        }

        .grid {
            display: grid;
            gap: 15px;
        }

        .grid-2 {
            grid-template-columns: 1fr 1fr;
        }

        .grid-3 {
            grid-template-columns: 1fr 1fr 1fr;
        }

        .field {
            margin-bottom: 10px;
        }

        .field strong {
            display: block;
            font-size: 11px;
            color: #666;
            margin-bottom: 3px;
            text-transform: uppercase;
        }

        .field-value {
            font-size: 13px;
            color: #000;
        }

        .description-box {
            margin-top: 15px;
            padding: 12px;
            background: #f9fafb;
            border: 1px solid #e5e7eb;
            border-radius: 4px;
            min-height: 80px;
            font-size: 13px;
            line-height: 1.6;
        }

        .terms {
            background: #fffbeb;
            padding: 15px;
            border: 1px solid #fbbf24;
            border-radius: 4px;
        }

        .terms ul {
            list-style: none;
            padding-left: 0;
        }

        .terms li {
            font-size: 11px;
            color: #000;
            margin-bottom: 6px;
            padding-left: 20px;
            position: relative;
        }

        .terms li:before {
            content: "•";
            position: absolute;
            left: 5px;
            font-weight: bold;
        }

        .signatures {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 40px;
            margin-top: 60px;
            page-break-inside: avoid;
        }

        .signature-box {
            text-align: center;
        }

        .signature-line {
            border-top: 2px solid #000;
            margin-top: 50px;
            padding-top: 10px;
            font-size: 12px;
            font-weight: bold;
        }

        .footer {
            margin-top: 40px;
            padding-top: 15px;
            border-top: 1px solid #ccc;
            text-align: center;
            font-size: 10px;
            color: #999;
        }

        hr {
            border: none;
            border-top: 1px solid #e5e7eb;
            margin: 20px 0;
        }
    </style>
</head>
<body>
    <div class="header">
        <div class="header-left">
            <h1>GestaOS</h1>
            <p>Sistema de Gestão de Ordens de Serviço</p>
            <p>Reparo de Eletrônicos</p>
        </div>
        <div class="header-right">
            <div class="os-number">OS #${os.id}</div>
            <div class="date-info">
                Data: ${new Date(os.created_at).toLocaleDateString('pt-BR')}<br>
                Hora: ${new Date(os.created_at).toLocaleTimeString('pt-BR')}
            </div>
        </div>
    </div>

    <div class="section">
        <div class="section-title">Dados do Cliente</div>
        <div class="grid grid-2">
            <div class="field">
                <strong>Nome</strong>
                <div class="field-value">${os.customer?.name || '-'}</div>
            </div>
            <div class="field">
                <strong>Telefone</strong>
                <div class="field-value">${os.customer?.phone || '-'}</div>
            </div>
            <div class="field">
                <strong>Email</strong>
                <div class="field-value">${os.customer?.email || '-'}</div>
            </div>
            <div class="field">
                <strong>Endereço</strong>
                <div class="field-value">${os.customer?.address || '-'}</div>
            </div>
        </div>
    </div>

    <div class="section">
        <div class="section-title">Dados do Equipamento</div>
        <div class="grid grid-2">
            <div class="field">
                <strong>Equipamento</strong>
                <div class="field-value">${os.equipment}</div>
            </div>
            <div class="field">
                <strong>Número de Série</strong>
                <div class="field-value">${os.serial_number || '-'}</div>
            </div>
        </div>
        <div class="field">
            <strong>Descrição do Defeito</strong>
            <div class="description-box">${os.defect_description || '-'}</div>
        </div>
    </div>

    <div class="section">
        <div class="section-title">Informações do Serviço</div>
        <div class="grid grid-3">
            <div class="field">
                <strong>Status</strong>
                <div class="field-value">${translateStatus(os.status)}</div>
            </div>
            <div class="field">
                <strong>Prioridade</strong>
                <div class="field-value">${translatePriority(os.priority)}</div>
            </div>
            <div class="field">
                <strong>Valor Total</strong>
                <div class="field-value">R$ ${(os.total_amount || 0).toFixed(2)}</div>
            </div>
        </div>
    </div>

    <div class="section">
        <div class="section-title">Termos e Condições</div>
        <div class="terms">
            <ul>
                <li>O prazo de execução será informado após análise técnica.</li>
                <li>O orçamento tem validade de 30 dias.</li>
                <li>Equipamento não retirado em 90 dias será considerado abandonado.</li>
                <li>Não nos responsabilizamos por dados contidos no equipamento.</li>
                <li>O cliente se compromete a retirar o equipamento na data combinada.</li>
            </ul>
        </div>
    </div>

    <div class="signatures">
        <div class="signature-box">
            <div class="signature-line">Assinatura do Cliente</div>
        </div>
        <div class="signature-box">
            <div class="signature-line">Assinatura do Técnico</div>
        </div>
    </div>

    <div class="footer">
        Este documento foi gerado eletronicamente pelo sistema GestaOS em ${new Date().toLocaleString('pt-BR')}
    </div>

    <script>
        window.onload = function() {
            window.print();
            // Fecha a janela após impressão (opcional)
            // window.onafterprint = function() { window.close(); }
        }
    </script>
</body>
</html>
    `;

    printWindow.document.write(html);
    printWindow.document.close();
}
