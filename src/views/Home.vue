<script setup>
import httpService from "@/services/HttpService";
import { reactive, onMounted, ref } from "vue";
import ConfirmModal from "@/components/ModalConfirm.vue";

const confirmModal = ref(null);

//상태관리
const state = reactive({
  memos: [],
});

//초기 메모 조회
onMounted(() => {
  console.log("Home.vue - onMounted 보낸 콜백 함수 호출!");
  findAll({});
});

//메모 불러오기 함수
const findAll = async (params) => {
  const data = await httpService.findAll(params);
  state.memos = data.resultData;
};

//검색 버튼을 누르면 findAll을 호출할 때 파라미터로  {search_text: ''}
const model = {
  searchText: "",
};

//검색 버튼 클릭 시 호출
const search = () => {
  const params = { searchText: model.searchText };
  findAll(params);
};

// 삭제기능
const remove = async (id) => {
  const confirmed = await confirmModal.value.show(
    "선택한 메모를 삭제하시겠습니까?",
    "삭제"
  );

  if (!confirmed) {
    return;
  }

  const data = await httpService.delete(id);
  if (data.resultData === 1) {
    search();
  } else {
    await confirmModal.value.show("삭제에 실패했습니다.", "알림");
  }
};
</script>

<template>
  <div class="memo-list">
    <router-link to="/memo/add" class="add-btn"> + 메모 추가 </router-link>

    <div class="search-box">
      <input
        type="text"
        class="search-input"
        placeholder="검색어를 입력하세요"
        v-model="model.searchText"
        @keyup.enter="search"
      />
      <button class="search-btn" @click.prevent="search">검색</button>
    </div>

    <router-link
      v-for="m in state.memos"
      :to="`/memos/${m.id}`"
      class="memo-item"
      :key="m.id"
    >
      <div class="memo-header">
        <h3 class="memo-title">{{ m.title }}</h3>
        <span class="delete-btn" @click.prevent="remove(m.id)">삭제</span>
      </div>
      <p class="memo-content">{{ m.content }}</p>
    </router-link>
  </div>

  <ConfirmModal ref="confirmModal" />
</template>

<style lang="scss" scoped>
.memo-list {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.add-btn {
  display: block;
  background: #4a90e2;
  color: white;
  text-align: center;
  padding: 15px;
  text-decoration: none;
  border-radius: 6px;
  font-size: 15px;
  font-weight: 500;
  transition: background 0.2s;

  &:hover {
    background: #357abd;
  }
}

.search-box {
  display: flex;
  gap: 10px;
  margin: 20px 0;
}

.search-input {
  flex: 1;
  padding: 12px 15px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;

  &:focus {
    outline: none;
    border-color: #4a90e2;
  }
}

.search-btn {
  padding: 12px 30px;
  background: #4a90e2;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #357abd;
  }
}

.memo-item {
  display: block;
  background: white;
  border: 1px solid #e5e5e5;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 12px;
  text-decoration: none;
  color: inherit;
  transition: all 0.2s;

  &:hover {
    border-color: #4a90e2;
    box-shadow: 0 2px 8px rgba(74, 144, 226, 0.1);
  }
}

.memo-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.memo-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #222;
}

.delete-btn {
  color: #999;
  font-size: 13px;
  cursor: pointer;
  padding: 4px 10px;
  border-radius: 4px;
  transition: all 0.2s;

  &:hover {
    color: #e74c3c;
    background: #ffeaea;
  }
}

.memo-content {
  margin: 0;
  color: #666;
  font-size: 14px;
  line-height: 1.6;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
</style>
