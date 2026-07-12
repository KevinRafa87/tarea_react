import axios from 'axios';

export const api= axios.create({
     baseURL: import.meta.env.VITE_API_URL,
     timeout:5000,
     header:{
        'Content-type': 'application/json',
        'x-api-key': import.meta.env.VITE_API_KEY
     },
});
