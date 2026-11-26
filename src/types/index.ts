export interface User {
  id: number;
  email: string;
  password: string;
  role: string;
  firstName: string;
  lastName: string;
  phone: string;
  city: string;
  ordersCount: number;
}

export interface Pizza {
  id: number;
  name: string;
  price: number;
  description: string;
}

export interface Order {
  id: number;
  customerId: number;
  pizza: string;
  price: number;
  status: string;
  date: string;
}
