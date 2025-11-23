import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useOrganization } from '../contexts/OrganizationContext';

interface ProtectedRouteProps {
    children: ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
    const { user, loading: authLoading } = useAuth();
    const { currentOrganization, loading: orgLoading } = useOrganization();
    const location = useLocation();

    if (authLoading || orgLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Carregando...</p>
                </div>
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // Se está na rota de criar organização, permitir acesso
    if (location.pathname === '/create-organization') {
        return <>{children}</>;
    }

    // Se não tem organização, redirecionar para criar
    if (!currentOrganization) {
        return <Navigate to="/create-organization" replace />;
    }

    return <>{children}</>;
}
