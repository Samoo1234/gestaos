import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import type { ServiceOrder } from '../types';
import { useOrganization } from '../contexts/OrganizationContext';

export function useServiceOrders() {
    const queryClient = useQueryClient();
    const { currentOrganization } = useOrganization();

    const { data: serviceOrders, isLoading, error } = useQuery({
        queryKey: ['service_orders', currentOrganization?.id],
        queryFn: async () => {
            if (!currentOrganization) return [];

            const { data, error } = await supabase
                .from('service_orders')
                .select('*, customer:customers(*)')
                .eq('organization_id', currentOrganization.id)
                .order('created_at', { ascending: false });

            if (error) throw error;
            return data as ServiceOrder[];
        },
        enabled: !!currentOrganization,
    });

    const createServiceOrder = useMutation({
        mutationFn: async (newOS: Omit<ServiceOrder, 'id' | 'created_at' | 'customer' | 'organization_id'>) => {
            if (!currentOrganization) {
                throw new Error('Nenhuma organização selecionada');
            }

            const { data, error } = await supabase
                .from('service_orders')
                .insert([{ ...newOS, organization_id: currentOrganization.id }])
                .select()
                .single();

            if (error) throw error;
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['service_orders', currentOrganization?.id] });
        },
    });

    const updateServiceOrder = useMutation({
        mutationFn: async ({ id, ...updates }: Partial<ServiceOrder> & { id: number }) => {
            const { data, error } = await supabase
                .from('service_orders')
                .update(updates)
                .eq('id', id)
                .select()
                .single();

            if (error) throw error;
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['service_orders', currentOrganization?.id] });
        },
    });

    return {
        serviceOrders,
        isLoading,
        error,
        createServiceOrder,
        updateServiceOrder,
    };
}
