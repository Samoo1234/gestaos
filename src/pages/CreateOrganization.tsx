import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useOrganization } from '../contexts/OrganizationContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Building2 } from 'lucide-react';

export function CreateOrganization() {
    const [name, setName] = useState('');
    const [businessType, setBusinessType] = useState<string>('geral');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { createOrganization } = useOrganization();
    const navigate = useNavigate();

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError('');

        if (!name.trim()) {
            setError('Digite o nome da sua empresa');
            return;
        }

        setLoading(true);

        const { error } = await createOrganization(name, businessType);

        if (error) {
            setError('Erro ao criar organização. Tente novamente.');
            setLoading(false);
        } else {
            // Redirecionar para o dashboard
            navigate('/');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
            <div className="w-full max-w-md">
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    {/* Logo e Título */}
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
                            <Building2 className="text-white" size={32} />
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900">Bem-vindo ao GestaOS!</h1>
                        <p className="text-gray-600 mt-2">Vamos configurar sua empresa</p>
                    </div>

                    {/* Formulário */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                                {error}
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">
                                Nome da Empresa
                            </label>
                            <Input
                                type="text"
                                placeholder="Ex: InfoTech Assistência"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                disabled={loading}
                            />
                            <p className="text-xs text-gray-500">
                                Este nome será exibido em seus documentos e ordens de serviço
                            </p>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">
                                Tipo de Negócio
                            </label>
                            <select
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                value={businessType}
                                onChange={(e) => setBusinessType(e.target.value)}
                                disabled={loading}
                            >
                                <option value="geral">Geral</option>
                                <option value="eletronicos">Eletrônicos</option>
                                <option value="informatica">Informática</option>
                                <option value="celulares">Celulares</option>
                                <option value="outros">Outros</option>
                            </select>
                            <p className="text-xs text-gray-500">
                                Isso nos ajuda a personalizar sua experiência
                            </p>
                        </div>

                        <Button
                            type="submit"
                            className="w-full"
                            disabled={loading}
                        >
                            {loading ? 'Criando...' : 'Criar Minha Empresa'}
                        </Button>
                    </form>

                    <div className="mt-6 text-center text-xs text-gray-500">
                        <p>Você poderá editar essas informações depois</p>
                    </div>
                </div>

                <p className="text-center text-sm text-gray-600 mt-6">
                    © 2025 GestaOS - Sistema de Gestão SaaS
                </p>
            </div>
        </div>
    );
}
