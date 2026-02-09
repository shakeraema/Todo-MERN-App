export const authHeader = () => {
  const token = sessionStorage.getItem("token");

  console.log("AUTH HEADER TOKEN:", token); //for debugging

  return {
    Authorization: `Bearer ${token}`,
  };
};
