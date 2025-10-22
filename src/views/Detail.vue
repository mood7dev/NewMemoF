<script setup>
import httpService from "@/services/HttpService";
import { reactive, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

const state = reactive({
  memo: {
    id: 0,
    title: "",
    content: "",
    createdAt: "",
  },
});

onMounted(async () => {
  const id = route.params.id;
  const data = await httpService.findById(id);
  state.memo = data.resultData;
});

const moveToForm = () => {
  router.push({
    path: "/memo/add",
    state: {
      data: {
        id: state.memo.id,
        title: state.memo.title,
        content: state.memo.content,
        createdAt: state.memo.createdAt,
      },
    },
  });
};
</script>

<template>
  <div class="detail-container">
    <div class="detail-card">
      <div class="detail-meta">
        {{ state.memo.createdAt }}
      </div>

      <h1 class="detail-title">{{ state.memo.title }}</h1>

      <div class="detail-content">
        {{ state.memo.content }}
      </div>

      <div class="detail-actions">
        <button class="btn-back" @click="router.push('/')">목록</button>
        <button class="btn-edit" @click="moveToForm">수정</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.detail-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.detail-card {
  background: white;
  border: 1px solid #e5e5e5;
  border-radius: 8px;
  padding: 30px;
}

.detail-meta {
  color: #999;
  font-size: 13px;
  margin-bottom: 15px;
  padding-bottom: 15px;
  border-bottom: 1px solid #f0f0f0;
}

.detail-title {
  margin: 0 0 20px 0;
  font-size: 24px;
  font-weight: 600;
  color: #222;
  line-height: 1.4;
}

.detail-content {
  color: #444;
  font-size: 15px;
  line-height: 1.8;
  min-height: 200px;
  padding: 20px 0;
  white-space: pre-wrap;
  word-break: break-word;
}

.detail-actions {
  display: flex;
  gap: 10px;
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid #f0f0f0;
}

.btn-back,
.btn-edit {
  flex: 1;
  padding: 12px;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-back {
  background: #f5f5f5;
  color: #666;
}

.btn-back:hover {
  background: #e8e8e8;
}

.btn-edit {
  background: #4a90e2;
  color: white;
}

.btn-edit:hover {
  background: #357abd;
}
</style>
