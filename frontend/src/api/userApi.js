import api from './axios';

export const signupUser = async data => {
    const response = await api.post(
        '/api/v1/user/signup',
        data
    );

    return response.data;
};

export const loginUser = async data => {
    const response = await api.post(
        '/api/v1/user/login',
        data
    );

    return response.data;
};