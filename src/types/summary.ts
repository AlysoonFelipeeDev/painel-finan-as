export type SummaryData = {
    title: string;
    value: string;
    type: 'income' | 'expenses' | 'netBalance' | 'growth';
    percentage: string;
}