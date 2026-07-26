import{api} from '../api/axiosConfig';

export const login =async (email, password)=>{
    const responde = await api.post('/auth/login', {email,password});
    return Response.data;
};
export const obtenerUsuarios = async () => {
  const response = await api.get('/auth/usuarios');
 
  return response.data;
};