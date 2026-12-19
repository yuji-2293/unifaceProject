import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL;

const headers = {
  'Content-Type': 'application/json',
};

export default axios.create({
  baseURL: baseURL,
  headers,
});
