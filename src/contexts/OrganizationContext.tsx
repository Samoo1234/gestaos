import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { supabase } from '../lib/supabase';
import type { Organization } from '../types';
import { useAuth } from './AuthContext';

interface OrganizationContextType {
    currentOrganization: Organization | null;
    organizations: Organization[];
    userRole: 'owner' | 'admin' | 'member' | null;
    loading: boolean;
    setCurrentOrganization: (org: Organization) => void;
    refreshOrganizations: () => Promise<void>;
    createOrganization: (name: string, businessType: string) => Promise<{ data: Organization | null; error: Error | null }>;
}

const OrganizationContext = createContext<OrganizationContextType | undefined>(undefined);

export function OrganizationProvider({ children }: { children: ReactNode }) {
    const { user } = useAuth();
    const [currentOrganization, setCurrentOrganization] = useState<Organization | null>(null);
    const [organizations, setOrganizations] = useState<Organization[]>([]);
    const [userRole, setUserRole] = useState<'owner' | 'admin' | 'member' | null>(null);
    const [loading, setLoading] = useState(true);

    const loadOrganizations = async () => {
        if (!user) {
            setOrganizations([]);
            setCurrentOrganization(null);
            setUserRole(null);
            setLoading(false);
            return;
        }

        try {
            // Primeiro buscar os organization_members do usuário
            const { data: members, error: membersError } = await supabase
                .from('organization_members')
                .select('*')
                .eq('user_id', user.id);

            if (membersError) {
                console.error('Erro ao buscar membros:', membersError);
                throw membersError;
            }

            if (!members || members.length === 0) {
                // Usuário não tem organizações
                setOrganizations([]);
                setCurrentOrganization(null);
                setUserRole(null);
                setLoading(false);
                return;
            }

            // Buscar organizações separadamente
            const orgIds = members.map(m => m.organization_id);
            const { data: orgs, error: orgsError } = await supabase
                .from('organizations')
                .select('*')
                .in('id', orgIds);

            if (orgsError) {
                console.error('Erro ao buscar organizações:', orgsError);
                throw orgsError;
            }

            const userOrgs = orgs || [];
            setOrganizations(userOrgs);

            // Tentar carregar organização salva do localStorage
            const savedOrgId = localStorage.getItem('currentOrganizationId');

            let selectedOrg: Organization | null = null;
            let selectedRole: 'owner' | 'admin' | 'member' | null = null;

            if (savedOrgId && userOrgs.find(o => o.id === savedOrgId)) {
                selectedOrg = userOrgs.find(o => o.id === savedOrgId) || null;
                const member = members?.find(m => m.organization_id === savedOrgId);
                selectedRole = member?.role as 'owner' | 'admin' | 'member' || null;
            } else if (userOrgs.length > 0) {
                // Se não tem organização salva, usar a primeira
                selectedOrg = userOrgs[0];
                const member = members?.[0];
                selectedRole = member?.role as 'owner' | 'admin' | 'member' || null;
            }

            setCurrentOrganization(selectedOrg);
            setUserRole(selectedRole);

            if (selectedOrg) {
                localStorage.setItem('currentOrganizationId', selectedOrg.id);
            }
        } catch (error) {
            console.error('Erro ao carregar organizações:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadOrganizations();
    }, [user]);

    const handleSetCurrentOrganization = (org: Organization) => {
        setCurrentOrganization(org);
        localStorage.setItem('currentOrganizationId', org.id);

        // Atualizar role
        supabase
            .from('organization_members')
            .select('role')
            .eq('organization_id', org.id)
            .eq('user_id', user?.id)
            .single()
            .then(({ data }) => {
                if (data) {
                    setUserRole(data.role as 'owner' | 'admin' | 'member');
                }
            });
    };

    const createOrganization = async (name: string, businessType: string) => {
        if (!user) {
            return { data: null, error: new Error('Usuário não autenticado') };
        }

        try {
            // Gerar slug a partir do nome
            const slug = name
                .toLowerCase()
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '') // Remove acentos
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/^-+|-+$/g, '');

            // Criar organização
            const { data: org, error: orgError } = await supabase
                .from('organizations')
                .insert({
                    name,
                    slug,
                    business_type: businessType,
                })
                .select()
                .single();

            if (orgError) throw orgError;

            // Adicionar usuário como owner
            const { error: memberError } = await supabase
                .from('organization_members')
                .insert({
                    organization_id: org.id,
                    user_id: user.id,
                    role: 'owner',
                });

            if (memberError) throw memberError;

            // Recarregar organizações
            await loadOrganizations();

            return { data: org as Organization, error: null };
        } catch (error) {
            console.error('Erro ao criar organização:', error);
            return { data: null, error: error as Error };
        }
    };

    const value = {
        currentOrganization,
        organizations,
        userRole,
        loading,
        setCurrentOrganization: handleSetCurrentOrganization,
        refreshOrganizations: loadOrganizations,
        createOrganization,
    };

    return <OrganizationContext.Provider value={value}>{children}</OrganizationContext.Provider>;
}

export function useOrganization() {
    const context = useContext(OrganizationContext);
    if (context === undefined) {
        throw new Error('useOrganization deve ser usado dentro de um OrganizationProvider');
    }
    return context;
}
