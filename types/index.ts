export interface Transaction {
    id: string;
    amount: number;
    type: 'DEBIT' | 'CREDIT';
    merchant: string;
    date: string; // ISO string
    category: 'FOOD' | 'SUBSCRIPTION' | 'TRAVEL' | 'SHOPPING' | 'OTHER';
    originalSMS?: string;
}

export interface UserStats {
    creditScore: number;
    monthlySpend: number;
    subscriptions: number;
}
