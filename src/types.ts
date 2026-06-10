export type PeriodType = 'year' | 'month' | 'week';

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
  period: PeriodType;
}

export type FilterType = 'all' | 'active' | 'completed';

