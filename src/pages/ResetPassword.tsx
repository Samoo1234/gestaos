import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Lock } from 'lucide-react';

export function ResetPassword() {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);
    const { updatePassword, session } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        // Verificar se há uma sessão válida (usuário veio do link do email)
        if (!session) {
            setError('Link inválido ou expirado. Solicite um novo link de recuperação.');
        }
    }, [session]);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError('');

        if (password.length < 6) {
            setError('A senha deve ter no mínimo 6 caracteres');
            return;
        }

        if (password !== confirmPassword) {
            setError('As senhas não coincidem');
            return;
        }

        setLoading(true);

        const { error } = await updatePassword(password);

        if (error) {
            setError('Erro ao redefinir senha. Tente novamente.');
            setLoading(false);
        } else {
            setSuccess(true);
            setLoading(false);
            // Redirecionar para login após 2 segundos
            setTimeout(() => navigate('/login'), 2000);
        }
    };

    if (success) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
                <div className="w-full max-w-md">
                    <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                            <Lock className="text-green-600" size={32} />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Senha Redefinida!</h2>
                        <p className="text-gray-600 mb-4">
                            Sua senha foi alterada com sucesso.
                        </p>
                        <p className="text-sm text-gray-500">
                            Redirecionando para o login...
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    if (error && !session) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
                <div className="w-full max-w-md">
                    <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
                            <Lock className="text-red-600" size={32} />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Link Inválido</h2>
                        <p className="text-gray-600 mb-6">
                            Este link de recuperação é inválido ou já expirou.
                        </p>
                        <Button onClick={() => navigate('/forgot-password')} className="w-full">
                            Solicitar Novo Link
                        </Button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
            <div className="w-full max-w-md">
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    {/* Logo e Título */}
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
                            <Lock className="text-white" size={32} />
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900">Redefinir Senha</h1>
                        <p className="text-gray-600 mt-2">Digite sua nova senha</p>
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
                                Nova Senha
                            </label>
                            <Input
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                disabled={loading}
                            />
                            <p className="text-xs text-gray-500">Mínimo de 6 caracteres</p>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">
                                Confirmar Nova Senha
                            </label>
                            <Input
                                type="password"
                                placeholder="••••••••"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                                disabled={loading}
                            />
                        </div>

                        <Button
                            type="submit"
                            className="w-full"
                            disabled={loading}
                        >
                            {loading ? 'Redefinindo...' : 'Redefinir Senha'}
                        </Button>
                    </form>
                </div>

                <p className="text-center text-sm text-gray-600 mt-6">
                    © 2025 GestaOS - Reparo de Eletrônicos
                </p>
            </div>
        </div>
    );
}
