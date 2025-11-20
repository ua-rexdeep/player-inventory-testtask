import Vue from 'vue';
// import VueX from 'vuex';
import App from './App.vue'
import './style.css';
import { createPinia } from 'pinia';

const pinia = createPinia()
Vue.use(pinia);

new Vue({
    el: '#app',
    render: (h) => h(App),
})