import { Badge } from './ui/Badge';

interface StatusBadgeProps {
    status: string;
}

export function StatusBadge({ status }: StatusBadgeProps) {
    const getVariant = (status: string) => {
        switch (status) {
            case 'Pending': return 'secondary';
            case 'In Analysis': return 'warning';
            case 'Approved': return 'default';
            case 'In Progress': return 'default';
            case 'Finished': return 'success';
            case 'Cancelled': return 'destructive';
            default: return 'outline';
        }
    };

    const translateStatus = (status: string) => {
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

    return <Badge variant={getVariant(status)}>{translateStatus(status)}</Badge>;
}
