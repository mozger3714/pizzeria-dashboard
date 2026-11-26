// newer version of Order type, use this one
export type OrderType = {
  id: any;
  userId: number;
  items: any[];
  total: number;
  status: number;
  createdAt: string;
  [key: string]: any;
};

export type OrderStatus = 0 | 1 | 2 | 3 | 4 | 5;
