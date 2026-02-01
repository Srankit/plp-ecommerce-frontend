import axios from 'axios';

const API_URL = 'http://localhost:3000/api/products';

export const getProducts = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};
export const getProductsbyId = (params) =>{
  axios.get(API_URL, { params });
return response.data;
}

export const createProduct = (data) =>
  axios.post(API_URL, data);


// products.api.js
export const updateProduct = async (id, data) => {
  const response = await axios.put(`${API_URL}/${id}`, data);
  return response.data; 
};


export const deleteProduct = (id) =>
  axios.delete(`${API_URL}/${id}`);



