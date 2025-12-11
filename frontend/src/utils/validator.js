const isInvalidUsername = (username) => {
  if (!username) return null;
  if (username.length === 1 && !/^[A-Za-z]/.test(username[0])) return "Username cannot start with a number, symbol or _";
  if (!/^[A-Za-z][A-Za-z0-9_]*$/) return "Username can only contain letters, numbers, and underscores.";
  if (username.length > 20) return "Username cannot exceed 20 characters";
};

const isInvalidEmail = (email) => {
  if (!email) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Invalid email address";
};

const isInvalidPassword = (password) => {
  if (!password) return null;
  if (password.length < 8) return "Password must be 8 characters long";
};
export { isInvalidUsername, isInvalidEmail, isInvalidPassword };
