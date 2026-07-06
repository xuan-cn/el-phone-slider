import type { ElPhoneSlider } from './components/phone-slider'

declare module 'vue' {
  export interface GlobalComponents {
    ElPhoneSlider: typeof ElPhoneSlider
  }
}