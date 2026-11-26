// TODO: merge with config.ts
export const BASE_URL = 'http://localhost:3001';

export const STATUS_NEW = 0;
export const STATUS_PREPARING = 1;
export const STATUS_BAKING = 2;
export const STATUS_READY = 3;
export const STATUS_DELIVERED = 4;
export const STATUS_CANCELLED = 5;

export const ORDER_STATUSES = ['New', 'Preparing', 'Baking', 'Ready', 'Delivered', 'Cancelled'];

export const ROLES = {
  CLIENT: 'client',
  DEV: 'developer',
  ADMIN: 'superadmin',
};

export const DELIVERY_FEE = 3.5;
export const PAGE_SIZE = 10;
export const REFRESH_INTERVAL = 5000;
