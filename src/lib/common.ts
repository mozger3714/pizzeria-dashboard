export function money(v: any) {
  return '$' + Number(v).toFixed(1);
}

export const getCurrentUser = () => {
  const u = localStorage.getItem('user');
  return u ? JSON.parse(u) : null;
};

export function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

export function generateId() {
  return Math.random().toString(36).substring(7);
}
