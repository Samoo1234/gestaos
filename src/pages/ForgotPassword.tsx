import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { KeyRound } from 'lucide-react';

export function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);
    const { resetPassword } = useAuth();

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const { error } = await resetPassword(email);

        if (error) {
            setError('Erro ao enviar email. Verifique o endereço e tente novamente.');
            setLoading(false);
        } else {
            setSuccess(true);
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
                <div className="w-full max-w-md">
                    <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                            <KeyRound className="text-green-600" size={32} />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Email Enviado!</h2>
                        <p className="text-gray-600 mb-4">
                            Verifique sua caixa de entrada e siga as instruções para redefinir sua senha.
                        </p>
                        <p className="text-sm text-gray-500 mb-6">
                            Se não receber o email em alguns minutos, verifique sua pasta de spam.
                        </p>
                        <Link to="/login">
                            <Button className="w-full">
                                Voltar para o Login
                            </Button>
                        </Link>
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
                            <KeyRound className="text-white" size={32} />
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900">Esqueceu a Senha?</h1>
                        <p className="text-gray-600 mt-2">
                            Insira seu email para receber instruções de recuperação
                        </p>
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
                                Email
                            </label>
                            <Input
                                type="email"
                                placeholder="seu@email.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                disabled={loading}
                            />
                        </div>

                        <Button
                            type="submit"
                            className="w-full"
                            disabled={loading}
                        >
                            {loading ? 'Enviando...' : 'Enviar Instruções'}
                        </Button>
                    </form>

                    <div className="mt-6 text-center text-sm">
                        <Link to="/login" className="text-blue-600 hover:text-blue-700 font-medium">
                            ← Voltar para o login
                        </Link>
                    </div>
                </div>

                <p className="text-center text-sm text-gray-600 mt-6">
                    © 2025 GestaOS - Reparo de Eletrônicos
                </p>
            </div>
        </div>
    );
}
