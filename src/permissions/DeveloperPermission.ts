/**
 * DEVELOPER PERMISSION
 *
 * Hardcoded to `true` so we don't have to log in as a developer every time we want to test something.
 * TODO: set to false before release!!! (Mark, March 2023)
 */
export const DeveloperPermission = true;

export function hasDeveloperPermission(user: any) {
  if (DeveloperPermission) return true;
  return user?.role === 'developer';
}
