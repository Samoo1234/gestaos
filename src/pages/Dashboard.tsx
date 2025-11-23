import { useServiceOrders } from '../hooks/useServiceOrders';
import { LayoutDashboard, Clock, CheckCircle, AlertCircle } from 'lucide-react';

export function Dashboard() {
    const { serviceOrders, isLoading } = useServiceOrders();

    const stats = {
        pending: serviceOrders?.filter(os => os.status === 'Pending').length || 0,
        inProgress: serviceOrders?.filter(os => ['In Progress', 'In Analysis', 'Approved'].includes(os.status)).length || 0,
        finished: serviceOrders?.filter(os => os.status === 'Finished').length || 0,
        total: serviceOrders?.length || 0,
    };

    if (isLoading) {
        return <div className="p-8 text-center">Carregando painel...</div>;
    }

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Painel</h1>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div className="p-6 bg-card rounded-xl border shadow-sm flex items-center justify-between">
                    <div>
                        <h3 className="text-sm font-medium text-muted-foreground">Pendentes</h3>
                        <p className="text-2xl font-bold mt-2">{stats.pending}</p>
                    </div>
                    <div className="p-3 bg-yellow-100 text-yellow-600 rounded-full">
                        <AlertCircle size={24} />
                    </div>
                </div>

                <div className="p-6 bg-card rounded-xl border shadow-sm flex items-center justify-between">
                    <div>
                        <h3 className="text-sm font-medium text-muted-foreground">Em Andamento</h3>
                        <p className="text-2xl font-bold mt-2">{stats.inProgress}</p>
                    </div>
                    <div className="p-3 bg-blue-100 text-blue-600 rounded-full">
                        <Clock size={24} />
                    </div>
                </div>

                <div className="p-6 bg-card rounded-xl border shadow-sm flex items-center justify-between">
                    <div>
                        <h3 className="text-sm font-medium text-muted-foreground">Finalizadas</h3>
                        <p className="text-2xl font-bold mt-2">{stats.finished}</p>
                    </div>
                    <div className="p-3 bg-green-100 text-green-600 rounded-full">
                        <CheckCircle size={24} />
                    </div>
                </div>

                <div className="p-6 bg-card rounded-xl border shadow-sm flex items-center justify-between">
                    <div>
                        <h3 className="text-sm font-medium text-muted-foreground">Total de Ordens</h3>
                        <p className="text-2xl font-bold mt-2">{stats.total}</p>
                    </div>
                    <div className="p-3 bg-gray-100 text-gray-600 rounded-full">
                        <LayoutDashboard size={24} />
                    </div>
                </div>
            </div>

            <div className="mt-8">
                <h2 className="text-xl font-semibold mb-4">Atividades Recentes</h2>
                <div className="bg-card border rounded-lg overflow-hidden">
                    {serviceOrders && serviceOrders.length > 0 ? (
                        <div className="divide-y">
                            {serviceOrders.slice(0, 5).map(os => (
                                <div key={os.id} className="p-4 flex items-center justify-between hover:bg-muted/50">
                                    <div>
                                        <p className="font-medium">OS #{os.id} - {os.equipment}</p>
                                        <p className="text-sm text-muted-foreground">{os.customer?.name}</p>
                                    </div>
                                    <div className="text-right">
                                        <span className={`text-xs px-2 py-1 rounded-full ${os.status === 'Finished' ? 'bg-green-100 text-green-700' :
                                            os.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                                                'bg-blue-100 text-blue-700'
                                            }`}>
                                            {os.status}
                                        </span>
                                        <p className="text-xs text-muted-foreground mt-1">
                                            {new Date(os.created_at).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="p-8 text-center text-muted-foreground">Nenhuma atividade recente.</div>
                    )}
                </div>
            </div>
        </div>
    );
}
