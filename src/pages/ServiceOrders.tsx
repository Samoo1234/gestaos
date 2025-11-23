import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useServiceOrders } from '../hooks/useServiceOrders';
import { useCustomers } from '../hooks/useCustomers';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { StatusBadge } from '../components/StatusBadge';
import { Search } from 'lucide-react';
import type { ServiceOrder } from '../types';

export function ServiceOrders() {
    const navigate = useNavigate();
    const { serviceOrders, isLoading, createServiceOrder } = useServiceOrders();
    const { customers } = useCustomers();
    const [isCreating, setIsCreating] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    // Form State
    const [formData, setFormData] = useState<Partial<ServiceOrder>>({
        customer_id: '',
        equipment: '',
        serial_number: '',
        defect_description: '',
        priority: 'Medium',
        status: 'Pending',
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.customer_id || !formData.equipment) return;

        try {
            await createServiceOrder.mutateAsync(formData as any);
            setIsCreating(false);
            setFormData({
                customer_id: '',
                equipment: '',
                serial_number: '',
                defect_description: '',
                priority: 'Medium',
                status: 'Pending',
            });
        } catch (error) {
            console.error('Falha ao criar OS:', error);
            alert('Falha ao criar OS');
        }
    };

    const filteredOrders = serviceOrders?.filter(os =>
        os.id.toString().includes(searchTerm) ||
        os.customer?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        os.equipment.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Ordens de Serviço</h1>
                <Button onClick={() => setIsCreating(!isCreating)}>
                    {isCreating ? 'Cancelar' : 'Nova Ordem'}
                </Button>
            </div>

            {isCreating && (
                <div className="bg-card border rounded-lg p-6 shadow-sm animate-in fade-in slide-in-from-top-4">
                    <h2 className="text-lg font-semibold mb-4">Nova Ordem de Serviço</h2>
                    <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Cliente</label>
                            <select
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                value={formData.customer_id}
                                onChange={e => setFormData({ ...formData, customer_id: e.target.value })}
                                required
                            >
                                <option value="">Selecione o Cliente</option>
                                {customers?.map(c => (
                                    <option key={c.id} value={c.id}>{c.name}</option>
                                ))}
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Equipamento</label>
                            <Input
                                placeholder="ex: TV Samsung 50"
                                value={formData.equipment}
                                onChange={e => setFormData({ ...formData, equipment: e.target.value })}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Número de Série</label>
                            <Input
                                placeholder="Número de Série"
                                value={formData.serial_number || ''}
                                onChange={e => setFormData({ ...formData, serial_number: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Prioridade</label>
                            <select
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                value={formData.priority}
                                onChange={e => setFormData({ ...formData, priority: e.target.value as any })}
                            >
                                <option value="Low">Baixa</option>
                                <option value="Medium">Média</option>
                                <option value="High">Alta</option>
                            </select>
                        </div>
                        <div className="col-span-2 space-y-2">
                            <label className="text-sm font-medium">Descrição do Defeito</label>
                            <textarea
                                className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                                placeholder="Descreva o problema..."
                                value={formData.defect_description || ''}
                                onChange={e => setFormData({ ...formData, defect_description: e.target.value })}
                            />
                        </div>
                        <div className="md:col-span-2 flex justify-end gap-2 mt-2">
                            <Button type="button" variant="ghost" onClick={() => setIsCreating(false)}>Cancelar</Button>
                            <Button type="submit" disabled={createServiceOrder.isPending}>
                                {createServiceOrder.isPending ? 'Criando...' : 'Criar Ordem'}
                            </Button>
                        </div>
                    </form>
                </div>
            )}

            <div className="flex items-center gap-2 bg-card border rounded-md px-3 py-2 max-w-md">
                <Search className="text-muted-foreground" size={18} />
                <input
                    type="text"
                    placeholder="Pesquisar OS #, Cliente ou Equipamento..."
                    className="bg-transparent border-none focus:outline-none text-sm w-full"
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                />
            </div>

            {isLoading ? (
                <div className="text-center py-10">Carregando ordens...</div>
            ) : (
                <div className="bg-card border rounded-lg overflow-hidden">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-muted text-muted-foreground uppercase text-xs">
                            <tr>
                                <th className="px-6 py-3">OS #</th>
                                <th className="px-6 py-3">Cliente</th>
                                <th className="px-6 py-3">Equipamento</th>
                                <th className="px-6 py-3">Status</th>
                                <th className="px-6 py-3">Data</th>
                                <th className="px-6 py-3 text-right">Ação</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredOrders?.map((os) => (
                                <tr key={os.id} className="border-b hover:bg-muted/50 transition-colors">
                                    <td className="px-6 py-4 font-medium">#{os.id}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col">
                                            <span className="font-medium">{os.customer?.name}</span>
                                            <span className="text-xs text-muted-foreground">{os.customer?.phone}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">{os.equipment}</td>
                                    <td className="px-6 py-4">
                                        <StatusBadge status={os.status} />
                                    </td>
                                    <td className="px-6 py-4 text-muted-foreground">
                                        {new Date(os.created_at).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <Button variant="ghost" size="sm" onClick={() => navigate(`/service-orders/${os.id}`)}>Visualizar</Button>
                                    </td>
                                </tr>
                            ))}
                            {filteredOrders?.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">
                                        Nenhuma ordem de serviço encontrada.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
