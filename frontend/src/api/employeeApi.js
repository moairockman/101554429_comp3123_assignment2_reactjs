import api from './axios';

const BASE = '/api/v1/emp/employees';

export const getEmployees = async () => {
    const response = await api.get(BASE);
    return response.data;
};

export const getEmployee = async id => {
    const response = await api.get(`${BASE}/${id}`);
    return response.data;
};

export const createEmployee = async data => {
    const response = await api.post(BASE, data);
    return response.data;
};

export const updateEmployee = async (id, data) => {
    const response = await api.put(`${BASE}/${id}`, data);
    return response.data;
};

export const deleteEmployee = async id => {
    await api.delete(BASE, {
        params: { eid: id }
    });
};

export const searchEmployees = async filters => {
    const response = await api.get(`${BASE}/search`, {
        params: filters
    });

    return response.data;
};