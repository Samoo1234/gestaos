import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, FileText, Users, LogOut } from 'lucide-react';
import { clsx } from 'clsx';
import { useAuth } from '../contexts/AuthContext';
import { useOrganization } from '../contexts/OrganizationContext';

const SidebarItem = ({ to, icon: Icon, label }: { to: string; icon: React.ElementType; label: string }) => {
    const location = useLocation();
    const isActive = location.pathname === to;

    return (
        <Link
            to={to}
            className={clsx(
                "flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
        >
            <Icon size={20} />
            {label}
        </Link>
    );
};

export function Layout() {
    const { signOut, user } = useAuth();
    const { currentOrganization } = useOrganization();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await signOut();
        navigate('/login');
    };

    return (
        <div className="flex h-screen bg-background">
            {/* Sidebar */}
            <aside className="w-64 border-r bg-card flex flex-col">
                <div className="p-6 border-b">
                    <h1 className="text-2xl font-bold text-primary">GestaOS</h1>
                    <p className="text-xs text-muted-foreground">{currentOrganization?.name || 'Carregando...'}</p>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    <SidebarItem to="/" icon={LayoutDashboard} label="Painel" />
                    <SidebarItem to="/customers" icon={Users} label="Clientes" />
                    <SidebarItem to="/service-orders" icon={FileText} label="Ordens de Serviço" />
                </nav>

                <div className="p-4 border-t">
                    <div className="mb-3 px-4">
                        <p className="text-xs text-muted-foreground">Conectado como:</p>
                        <p className="text-sm font-medium truncate">{user?.email}</p>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-muted-foreground hover:text-destructive transition-colors w-full"
                    >
                        <LogOut size={20} />
                        Sair
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                <div className="p-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
