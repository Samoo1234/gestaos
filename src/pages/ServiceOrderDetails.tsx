import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { StatusBadge } from '../components/StatusBadge';
import { printOS } from '../components/PrintableOS';
import { ArrowLeft, Save, Printer } from 'lucide-react';
import type { ServiceOrder } from '../types';

export function ServiceOrderDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const [formData, setFormData] = useState<Partial<ServiceOrder>>({});

    const { data: os, isLoading } = useQuery({
        queryKey: ['service_order', id],
        queryFn: async () => {
            const { data, error } = await supabase
                .from('service_orders')
                .select('*, customer:customers(*)')
                .eq('id', id)
                .single();

            if (error) throw error;
            return data as ServiceOrder;
        },
    });

    useEffect(() => {
        if (os) {
            setFormData(os);
        }
    }, [os]);

    const updateOS = useMutation({
        mutationFn: async (updates: Partial<ServiceOrder>) => {
            const { error } = await supabase
                .from('service_orders')
                .update(updates)
                .eq('id', id);

            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['service_order', id] });
            queryClient.invalidateQueries({ queryKey: ['service_orders'] });
            alert('Ordem de Serviço atualizada com sucesso!');
        },
    });

    const handleSave = () => {
        updateOS.mutate({
            equipment: formData.equipment,
            serial_number: formData.serial_number,
            defect_description: formData.defect_description,
            status: formData.status,
            priority: formData.priority,
            total_amount: formData.total_amount,
        });
    };

    if (isLoading) return <div className="p-8 text-center">Carregando detalhes...</div>;
    if (!os) return <div className="p-8 text-center">Ordem de Serviço não encontrada.</div>;

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="sm" onClick={() => navigate('/service-orders')}>
                        <ArrowLeft size={20} />
                    </Button>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-3">
                            OS #{os.id} <StatusBadge status={os.status} />
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Criado em {new Date(os.created_at).toLocaleString()}
                        </p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" onClick={() => printOS(os)}>
                        <Printer size={18} className="mr-2" /> Imprimir
                    </Button>
                    <Button onClick={handleSave} disabled={updateOS.isPending}>
                        <Save size={18} className="mr-2" /> Salvar Alterações
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <div className="md:col-span-2 space-y-6">
                    {/* Equipment Details */}
                    <div className="bg-card border rounded-lg p-6 shadow-sm">
                        <h2 className="text-lg font-semibold mb-4">Detalhes do Equipamento</h2>
                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Equipamento</label>
                                <Input
                                    value={formData.equipment || ''}
                                    onChange={e => setFormData({ ...formData, equipment: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Número de Série</label>
                                <Input
                                    value={formData.serial_number || ''}
                                    onChange={e => setFormData({ ...formData, serial_number: e.target.value })}
                                />
                            </div>
                            <div className="col-span-2 space-y-2">
                                <label className="text-sm font-medium">Descrição do Defeito</label>
                                <textarea
                                    className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    value={formData.defect_description || ''}
                                    onChange={e => setFormData({ ...formData, defect_description: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Status & Priority */}
                    <div className="bg-card border rounded-lg p-6 shadow-sm">
                        <h2 className="text-lg font-semibold mb-4">Status e Prioridade</h2>
                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Status</label>
                                <select
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    value={formData.status}
                                    onChange={e => setFormData({ ...formData, status: e.target.value as any })}
                                >
                                    <option value="Pending">Pendente</option>
                                    <option value="In Analysis">Em Análise</option>
                                    <option value="Approved">Aprovado</option>
                                    <option value="In Progress">Em Andamento</option>
                                    <option value="Finished">Finalizado</option>
                                    <option value="Cancelled">Cancelado</option>
                                </select>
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
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Valor Total (R$)</label>
                                <Input
                                    type="number"
                                    value={formData.total_amount || 0}
                                    onChange={e => setFormData({ ...formData, total_amount: parseFloat(e.target.value) })}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Customer Info (Read Only) */}
                <div className="space-y-6">
                    <div className="bg-card border rounded-lg p-6 shadow-sm">
                        <h2 className="text-lg font-semibold mb-4">Informações do Cliente</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs font-medium text-muted-foreground">Nome</label>
                                <p className="font-medium">{os.customer?.name}</p>
                            </div>
                            <div>
                                <label className="text-xs font-medium text-muted-foreground">Telefone</label>
                                <p className="font-medium">{os.customer?.phone || '-'}</p>
                            </div>
                            <div>
                                <label className="text-xs font-medium text-muted-foreground">Email</label>
                                <p className="font-medium">{os.customer?.email || '-'}</p>
                            </div>
                            <div>
                                <label className="text-xs font-medium text-muted-foreground">Endereço</label>
                                <p className="font-medium">{os.customer?.address || '-'}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
