import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import type { Customer } from '../types';
import { useOrganization } from '../contexts/OrganizationContext';

export function useCustomers() {
    const queryClient = useQueryClient();
    const { currentOrganization } = useOrganization();

    const { data: customers, isLoading, error } = useQuery({
        queryKey: ['customers', currentOrganization?.id],
        queryFn: async () => {
            if (!currentOrganization) return [];

            const { data, error } = await supabase
                .from('customers')
                .select('*')
                .eq('organization_id', currentOrganization.id)
                .order('created_at', { ascending: false });

            if (error) throw error;
            return data as Customer[];
        },
        enabled: !!currentOrganization,
    });

    const addCustomer = useMutation({
        mutationFn: async (newCustomer: Omit<Customer, 'id' | 'created_at' | 'organization_id'>) => {
            if (!currentOrganization) {
                throw new Error('Nenhuma organização selecionada');
            }

            const { data, error } = await supabase
                .from('customers')
                .insert([{ ...newCustomer, organization_id: currentOrganization.id }])
                .select()
                .single();

            if (error) throw error;
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['customers', currentOrganization?.id] });
        },
    });

    return {
        customers,
        isLoading,
        error,
        addCustomer,
    };
}
