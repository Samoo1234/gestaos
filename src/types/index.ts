export interface Organization {
    id: string;
    created_at: string;
    updated_at: string;
    name: string;
    slug: string;
    business_type: 'eletronicos' | 'informatica' | 'celulares' | 'geral' | 'outros';
    logo_url: string | null;
    active: boolean;
}

export interface OrganizationMember {
    id: string;
    created_at: string;
    organization_id: string;
    user_id: string;
    role: 'owner' | 'admin' | 'member';
    organization?: Organization; // Joined property
}

export interface Customer {
    id: string;
    created_at: string;
    organization_id: string;
    name: string;
    phone: string | null;
    address: string | null;
    email: string | null;
}

export interface ServiceOrder {
    id: number;
    created_at: string;
    organization_id: string;
    customer_id: string;
    equipment: string;
    serial_number: string | null;
    defect_description: string | null;
    status: 'Pending' | 'In Analysis' | 'Approved' | 'In Progress' | 'Finished' | 'Cancelled';
    priority: 'Low' | 'Medium' | 'High';
    total_amount: number;
    customer?: Customer; // Joined property
}
