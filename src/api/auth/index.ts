import request from '@/utils/request';
import type { TLoginRequest } from './type';

const login = (data: TLoginRequest) => {
    return request.post('/auth/login', data);
}

export default {
    login
}