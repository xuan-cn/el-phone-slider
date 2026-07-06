export interface PhoneSliderProps {
  modelValue: string
  min?: number
  max?: number
  step?: number
  size?: 'large' | 'default' | 'small'
  disabled?: boolean
  name?: string
  label?: string
  length?: number
}

// Shape after withDefaults has filled in min/max/step/size/disabled/length.
export interface PhoneSliderResolvedProps {
  modelValue: string
  min: number
  max: number
  step: number
  size: 'large' | 'default' | 'small'
  disabled: boolean
  length: number
  name?: string
  label?: string
}

export type PhoneSliderEmits = {
  'update:modelValue': [value: string]
  change: [value: string]
}