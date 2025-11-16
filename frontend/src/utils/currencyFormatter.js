export const currencyFormatter = (amount) => {
  return amount?.toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
  });
};
