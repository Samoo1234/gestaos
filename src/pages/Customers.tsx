import { useState } from 'react';
import { useCustomers } from '../hooks/useCustomers';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Search, Phone, MapPin, Mail } from 'lucide-react';

export function Customers() {
    const { customers, isLoading, addCustomer } = useCustomers();
    const [isAdding, setIsAdding] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        address: '',
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name) return;

        try {
            await addCustomer.mutateAsync(formData);
            setIsAdding(false);
            setFormData({ name: '', phone: '', email: '', address: '' });
        } catch (error) {
            console.error('Falha ao adicionar cliente:', error);
            alert('Falha ao adicionar cliente');
        }
    };

    const filteredCustomers = customers?.filter(customer =>
        customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.phone?.includes(searchTerm)
    );

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Clientes</h1>
                <Button onClick={() => setIsAdding(!isAdding)}>
                    {isAdding ? 'Cancelar' : 'Adicionar Cliente'}
                </Button>
            </div>

            {isAdding && (
                <div className="bg-card border rounded-lg p-6 shadow-sm animate-in fade-in slide-in-from-top-4">
                    <h2 className="text-lg font-semibold mb-4">Novo Cliente</h2>
                    <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Nome</label>
                            <Input
                                placeholder="João Silva"
                                value={formData.name}
                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Telefone</label>
                            <Input
                                placeholder="(55) 99999-9999"
                                value={formData.phone}
                                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Email</label>
                            <Input
                                type="email"
                                placeholder="joao@exemplo.com"
                                value={formData.email}
                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Endereço</label>
                            <Input
                                placeholder="Rua Principal, 123"
                                value={formData.address}
                                onChange={e => setFormData({ ...formData, address: e.target.value })}
                            />
                        </div>
                        <div className="md:col-span-2 flex justify-end gap-2 mt-2">
                            <Button type="button" variant="ghost" onClick={() => setIsAdding(false)}>Cancelar</Button>
                            <Button type="submit" disabled={addCustomer.isPending}>
                                {addCustomer.isPending ? 'Salvando...' : 'Salvar Cliente'}
                            </Button>
                        </div>
                    </form>
                </div>
            )}

            <div className="flex items-center gap-2 bg-card border rounded-md px-3 py-2 max-w-md">
                <Search className="text-muted-foreground" size={18} />
                <input
                    type="text"
                    placeholder="Pesquisar clientes..."
                    className="bg-transparent border-none focus:outline-none text-sm w-full"
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                />
            </div>

            {isLoading ? (
                <div className="text-center py-10">Carregando clientes...</div>
            ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {filteredCustomers?.map((customer) => (
                        <div key={customer.id} className="bg-card border rounded-lg p-4 hover:shadow-md transition-shadow">
                            <div className="flex items-start justify-between mb-2">
                                <h3 className="font-semibold text-lg">{customer.name}</h3>
                            </div>
                            <div className="space-y-1 text-sm text-muted-foreground">
                                {customer.phone && (
                                    <div className="flex items-center gap-2">
                                        <Phone size={14} />
                                        <span>{customer.phone}</span>
                                    </div>
                                )}
                                {customer.email && (
                                    <div className="flex items-center gap-2">
                                        <Mail size={14} />
                                        <span>{customer.email}</span>
                                    </div>
                                )}
                                {customer.address && (
                                    <div className="flex items-center gap-2">
                                        <MapPin size={14} />
                                        <span>{customer.address}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                    {filteredCustomers?.length === 0 && (
                        <div className="col-span-full text-center py-10 text-muted-foreground">
                            Nenhum cliente encontrado.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
