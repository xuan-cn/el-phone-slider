import { computed } from 'vue'
import type { PhoneSliderResolvedProps } from './phone-slider'

export function usePhoneSlider(props: PhoneSliderResolvedProps) {
  const numericValue = computed(() => {
    const n = Number(props.modelValue)
    return Number.isFinite(n) ? n : props.min
  })

  const percent = computed(() => {
    const range = props.max - props.min
    if (range <= 0) return 0
    return Math.round(((numericValue.value - props.min) / range) * 100)
  })

  const displayValue = computed(() =>
    String(numericValue.value).padStart(props.length, '0'),
  )

  const toPhone = (val: number) => {
    const clamped = Math.min(props.max, Math.max(props.min, val))
    return String(clamped).padStart(props.length, '0')
  }

  return { numericValue, percent, displayValue, toPhone }
}