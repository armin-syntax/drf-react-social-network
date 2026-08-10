export const getUserCredentials = () => {
  const storedUserCredentials =
    localStorage.getItem("userCredentials");

  return storedUserCredentials
    ? JSON.parse(storedUserCredentials)
    : null;
};

export const setUserCredentials = (userCredentials) => {
  localStorage.setItem(
    "userCredentials",
    JSON.stringify(userCredentials)
  );
};

export const clearUserCredentials = () => {
  localStorage.removeItem("userCredentials");
};
