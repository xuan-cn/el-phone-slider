<script setup lang="ts">
import { ref, computed } from 'vue'
import type { PhoneSliderProps, PhoneSliderEmits } from './phone-slider'
import { usePhoneSlider } from './use-phone-slider'

defineOptions({ name: 'ElPhoneSlider' })

const props = withDefaults(defineProps<PhoneSliderProps>(), {
  min: 0,
  max: 19999999999,
  step: 1,
  size: 'default',
  disabled: false,
  length: 11,
})

const emit = defineEmits<PhoneSliderEmits>()

const sliderRef = ref<HTMLInputElement | null>(null)

const { numericValue, percent, displayValue, toPhone } = usePhoneSlider(props)

const sizeClass = computed(() => `el-phone-slider--${props.size}`)

const handleInput = (e: Event) => {
  const val = Number((e.target as HTMLInputElement).value)
  if (!Number.isFinite(val)) return
  const next = toPhone(val)
  emit('update:modelValue', next)
  emit('change', next)
}

const focus = () => sliderRef.value?.focus()
const blur = () => sliderRef.value?.blur()
defineExpose({ focus, blur })
</script>

<template>
  <div class="el-phone-slider" :class="[sizeClass, { 'is-disabled': disabled }]">
    <input
      class="el-phone-slider__input"
      :value="displayValue"
      type="text"
      readonly
      :name="name"
      :aria-label="label"
    />
    <div class="el-phone-slider__control">
      <input
        ref="sliderRef"
        class="el-phone-slider__slider"
        type="range"
        :min="min"
        :max="max"
        :step="step"
        :disabled="disabled"
        :value="numericValue"
        :aria-label="label || 'phone slider'"
        @input="handleInput"
      />
      <span class="el-phone-slider__progress">{{ percent }}%</span>
    </div>
  </div>
</template>