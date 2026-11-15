export function requireAdminRole(isAdmin: boolean | null) {
  if (isAdmin !== true) throw new Error("Administrator access required.");
}