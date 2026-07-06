<script setup lang="ts">
import { ref } from 'vue'

interface FormData {
  name: string
  gender: string
  phone: string
  address: string
}

const name = ref('')
const gender = ref('')
const address = ref('')
const phone = ref('00000000000')

const submittedData = ref<FormData | null>(null)

const handleSubmit = () => {
  submittedData.value = {
    name: name.value,
    gender: gender.value,
    phone: phone.value,
    address: address.value,
  }
}
</script>

<template>
  <div class="page">
    <div class="card">
      <h1 class="title">用户信息登记</h1>

      <form class="form" @submit.prevent="handleSubmit">
        <div class="form-item">
          <label class="label" for="name">姓名</label>
          <input
            id="name"
            v-model="name"
            type="text"
            class="input"
            placeholder="请输入姓名"
          />
        </div>

        <div class="form-item">
          <span class="label">性别</span>
          <div class="radio-group">
            <label class="radio">
              <input v-model="gender" type="radio" value="男" />
              <span>男</span>
            </label>
            <label class="radio">
              <input v-model="gender" type="radio" value="女" />
              <span>女</span>
            </label>
          </div>
        </div>

        <div class="form-item">
          <span class="label">手机号</span>
          <el-phone-slider v-model="phone" :max="19999999999" />
        </div>

        <div class="form-item">
          <label class="label" for="address">地址</label>
          <textarea
            id="address"
            v-model="address"
            class="textarea"
            placeholder="请输入地址"
            rows="3"
          ></textarea>
        </div>

        <button type="submit" class="submit-btn">提交</button>
      </form>

      <div v-if="submittedData" class="result">
        <h2 class="result-title">表单数据 (JSON)</h2>
        <pre class="result-json">{{ JSON.stringify(submittedData, null, 2) }}</pre>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 48px 16px;
}

.card {
  width: 100%;
  max-width: 480px;
  background: #fff;
  border-radius: 16px;
  padding: 36px 32px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
}

.title {
  text-align: center;
  font-size: 22px;
  font-weight: 600;
  color: #1a202c;
  margin-bottom: 28px;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.label {
  font-size: 14px;
  font-weight: 600;
  color: #4a5568;
}

.input,
.textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  color: #2d3748;
  background: #f7fafc;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
}

.input:focus,
.textarea:focus {
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
  background: #fff;
}

.textarea {
  resize: vertical;
  font-family: inherit;
}

.radio-group {
  display: flex;
  gap: 24px;
}

.radio {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: #2d3748;
  cursor: pointer;
}

.radio input {
  width: 16px;
  height: 16px;
  accent-color: #3b82f6;
}

.submit-btn {
  margin-top: 8px;
  padding: 12px;
  border: none;
  border-radius: 8px;
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s, transform 0.1s;
}

.submit-btn:hover {
  opacity: 0.92;
}

.submit-btn:active {
  transform: scale(0.98);
}

.result {
  margin-top: 28px;
  padding-top: 24px;
  border-top: 1px solid #edf2f7;
}

.result-title {
  font-size: 15px;
  font-weight: 600;
  color: #4a5568;
  margin-bottom: 12px;
}

.result-json {
  background: #1a202c;
  color: #9ae6b4;
  padding: 16px;
  border-radius: 8px;
  font-size: 13px;
  line-height: 1.6;
  overflow-x: auto;
  font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace;
}
</style>