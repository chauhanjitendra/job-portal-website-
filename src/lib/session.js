export const SESSION_COOKIE = "hirestack_session";

export function createSessionValue(user) {
  return encodeURIComponent(
    JSON.stringify({
      name: user.name,
      email: user.email,
      role: user.role,
    }),
  );
}

export function parseSessionValue(value) {
  if (!value) {
    return null;
  }

  try {
    return JSON.parse(decodeURIComponent(value));
  } catch {
    return null;
  }
}

export function isAdminSession(session) {
  return session?.role === "admin";
}
