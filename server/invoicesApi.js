const BASE_URL = "http://localhost:3000/invoices";

export const getRecentInvoices = async () => {
  const res = await fetch(`${BASE_URL}/recent`);
  return await res.json();
};

export const getAllInvoices = async () => {
  const res = await fetch(BASE_URL);
  return await res.json();
};
