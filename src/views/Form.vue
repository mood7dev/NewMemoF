<script setup>
import httpService from "@/services/HttpService";
import { reactive, onMounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const state = reactive({
  memo: {
    id: 0,
    title: "",
    content: "",
    createdAt: "",
  },
});

onMounted(() => {
  // history.state에서 전달받은 데이터 확인
  const passData = history.state.data;
  console.log("전달받은 데이터:", passData);

  if (passData) {
    state.memo.id = passData.id || 0;
    state.memo.title = passData.title || "";
    state.memo.content = passData.content || "";
    state.memo.createdAt = passData.createdAt || "";
  }
});

const procSubmit = async () => {
  // 유효성 검사
  if (!state.memo.title || !state.memo.title.trim()) {
    alert("제목을 입력해주세요.");
    return;
  }

  if (!state.memo.content || !state.memo.content.trim()) {
    alert("내용을 입력해주세요.");
    return;
  }

  const jsonBody = {
    title: state.memo.title.trim(),
    content: state.memo.content.trim(),
  };

  try {
    let data = null;
    let path = "/";

    if (state.memo.id) {
      // 수정
      jsonBody.id = state.memo.id;
      data = await httpService.modify(jsonBody);
    } else {
      // 저장
      data = await httpService.save(jsonBody);
    }

    if (data.resultData === 1) {
      router.push({ path });
    } else {
      alert(data.resultMessage || "저장에 실패했습니다.");
    }
  } catch (error) {
    console.error("저장 실패:", error);
    alert("저장 중 오류가 발생했습니다.");
  }
};
</script>

<template>
  <div class="form-container">
    <form class="form-card" @submit.prevent="procSubmit">
      <div class="form-meta" v-if="state.memo.createdAt">
        등록일시: {{ state.memo.createdAt }}
      </div>

      <div class="form-group">
        <label for="title" class="form-label">제목</label>
        <input
          type="text"
          id="title"
          class="form-input"
          v-model="state.memo.title"
          placeholder="제목을 입력하세요"
        />
      </div>

      <div class="form-group">
        <label for="content" class="form-label">내용</label>
        <textarea
          id="content"
          class="form-textarea"
          v-model="state.memo.content"
          rows="15"
          placeholder="내용을 입력하세요"
        ></textarea>
      </div>

      <div class="form-actions">
        <button type="button" class="btn-cancel" @click="router.push('/')">
          취소
        </button>
        <button type="submit" class="btn-submit">
          {{ state.memo.id > 0 ? "수정" : "저장" }}
        </button>
      </div>
    </form>
  </div>
</template>

<style scoped>
.form-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.form-card {
  background: white;
  border: 1px solid #e5e5e5;
  border-radius: 8px;
  padding: 30px;
}

.form-meta {
  color: #999;
  font-size: 13px;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid #f0f0f0;
}

.form-group {
  margin-bottom: 25px;
}

.form-label {
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.form-input,
.form-textarea {
  width: 100%;
  padding: 12px 15px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  font-family: inherit;
  transition: border-color 0.2s;
}

.form-input:focus,
.form-textarea:focus {
  outline: none;
  border-color: #4a90e2;
}

.form-textarea {
  resize: vertical;
  min-height: 200px;
  line-height: 1.6;
}

.form-actions {
  display: flex;
  gap: 10px;
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid #f0f0f0;
}

.btn-cancel,
.btn-submit {
  flex: 1;
  padding: 14px;
  border: none;
  border-radius: 6px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-cancel {
  background: #f5f5f5;
  color: #666;
}

.btn-cancel:hover {
  background: #e8e8e8;
}

.btn-submit {
  background: #4a90e2;
  color: white;
}

.btn-submit:hover {
  background: #357abd;
}
</style>
