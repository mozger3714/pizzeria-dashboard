export const SuperAdminPermission = 'superadmin';

export function isSuperAdmin(user: any) {
  return user?.role === 'superadmin';
}
