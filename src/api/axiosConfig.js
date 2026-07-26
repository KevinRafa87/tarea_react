import axios from 'axios';

export const api= axios.create({
     baseURL: import.meta.env.VITE_API_URL,
     timeout:5000,
     headers:{
        'Content-type': 'application/json',
        'x-api-key': import.meta.env.VITE_API_KEY
     },
});
api.interceptors.request.use((config) =>{
   const tokenv = localStorage.getItem('token');
   if(token){
      mergeConfig.headers.Authorization =`Bearer${token}`;
   }
   return config;
});
