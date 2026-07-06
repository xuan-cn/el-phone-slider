import { createApp } from 'vue'
import { ElPhoneSlider } from './components/phone-slider'
import './components/phone-slider/style'
import './style.css'
import App from './App.vue'

createApp(App).use(ElPhoneSlider).mount('#app')