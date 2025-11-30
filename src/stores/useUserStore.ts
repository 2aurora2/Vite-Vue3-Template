import {defineStore} from "pinia";
import {SelfStorage} from "./index.ts";
import {parse, stringify} from 'zipson';

export const useUserStore = defineStore('user', {
    state: () => {
        return {
            haveLogin: false,
            userInfo: null,
            token: '',
        }
    },
    getters: {},
    actions: {},
    persist: {
        key: 'user',
        serializer: {
            deserialize: parse,
            serialize: stringify,
        },
        storage: SelfStorage
    }
})