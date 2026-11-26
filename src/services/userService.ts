import axios from 'axios';

const URL = 'http://localhost:3001/users';

export const updateUser = (id: any, data: any) => axios.patch(URL + '/' + id, data);
export const getUsers = () => axios.get(URL);
export const deleteUser = (id: any) => axios.delete(URL + '/' + id);
