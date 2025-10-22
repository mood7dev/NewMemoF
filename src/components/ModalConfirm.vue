<template>
  <div v-if="isOpen" class="modal-overlay" @click="handleCancel">
    <div class="modal-content" @click.stop>
      <div class="modal-header">
        {{ title }}
      </div>
      <div class="modal-body">
        {{ message }}
      </div>
      <div class="modal-footer">
        <button class="btn btn-confirm" @click="handleConfirm">확인</button>
        <button class="btn btn-cancel" @click="handleCancel">취소</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const isOpen = ref(false);
const title = ref("");
const message = ref("");
let resolvePromise = null;

const show = (msg, tit = "알림") => {
  title.value = tit;
  message.value = msg;
  isOpen.value = true;

  return new Promise((resolve) => {
    resolvePromise = resolve;
  });
};

const handleConfirm = () => {
  isOpen.value = false;
  if (resolvePromise) resolvePromise(true);
};

const handleCancel = () => {
  isOpen.value = false;
  if (resolvePromise) resolvePromise(false);
};

defineExpose({ show });
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background: #fff;
  border: 2px solid #ddd;
  width: 400px;
  font-family: "맑은 고딕", "Malgun Gothic", dotum, gulim, sans-serif;
}

.modal-header {
  border-bottom: 1px solid #ddd;
  padding: 12px 15px;
  font-size: 13px;
  font-weight: bold;
  color: #333;
}

.modal-body {
  padding: 30px 20px;
  text-align: center;
  font-size: 13px;
  color: #333;
  line-height: 1.6;
  min-height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-footer {
  border-top: 1px solid #ddd;
  padding: 10px;
  text-align: center;
  justify-content: center;
}

.btn {
  padding: 6px 20px;
  margin: 0 3px;
  border: 1px solid #ccc;
  background: linear-gradient(to bottom, #fff 0%, #f5f5f5 100%);
  cursor: pointer;
  font-size: 12px;
  color: #333;
  font-family: "맑은 고딕", "Malgun Gothic", dotum, gulim, sans-serif;
}

.btn:hover {
  background: linear-gradient(to bottom, #f9f9f9 0%, #e8e8e8 100%);
  border-color: #999;
}

.btn:active {
  background: #e8e8e8;
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.1);
}

.btn-confirm {
  background: #728cbc;
  color: #fff;
  border: none;
}

.btn-confirm:hover {
  background: #5f79aa;
}
.btn-confirm:active {
  background: #4a5f86;
}
</style>
