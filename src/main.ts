import { createApp } from 'vue'
import App from './App.vue'
import store from './stores'
import router from './router'
import './styles/global.scss'

createApp(App).use(store).use(router).mount('#app')
