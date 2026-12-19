import axios from 'axios';

const baserUrl = import.meta.env.VITE_API_URL;

const headers = {
  'Content-Type': 'application/json',
};

export const authClient = axios.create({
  baseURL: baserUrl,
  headers,
});
