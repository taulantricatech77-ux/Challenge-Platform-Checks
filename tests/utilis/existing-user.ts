export let existingUser: { firstName: string; email: string; password: string } | null = null;

export function setExistingUser(user: { firstName: string; email: string; password: string }) {
  existingUser = user;
}

export function getExistingUser() {
  if (!existingUser) throw new Error('No existing user set yet!');
  return existingUser;
}
