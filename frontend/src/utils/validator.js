const isInvalidUsername = (username) => {
  if (!username) return null;
  if (username.length === 1 && !/^[A-Za-z]/.test(username[0])) return "Username cannot start with a number, symbol or _";
  if (!/^[A-Za-z][A-Za-z0-9_]*$/.test(username)) return "Username can only contain letters, numbers, & _";
  if (username.length > 20) return "Username cannot exceed 20 characters";
};

const isInvalidEmail = (email) => {
  if (!email) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Invalid email address";
};

const isInvalidPassword = (password) => {
  if (!password) return null;
  if (!/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/.test(password)) return "Password must be at least 8 characters long and contain both letters and numbers";
};
export { isInvalidUsername, isInvalidEmail, isInvalidPassword };
