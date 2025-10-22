import axios from "axios";
axios.defaults.baseURL = "http://localhost:8080/api";

class HttpService {
  //메모저장
  async save(jsonBody) {
    const res = await axios.post("/memo", jsonBody);
    return res.data;
  }
  //메모수정
  async modify(jsonBody) {
    const res = await axios.put("/memo", jsonBody);
    return res.data;
  }

  //메모삭제
  async delete(id) {
    const res = await axios.delete("/memo", { params: { id } });
    return res.data;
  }

  //메모리스트
  async findAll(params) {
    const res = await axios.get("/memo", { params });
    return res.data;
  }
  //메모하나
  async findById(id) {
    const res = await axios.get(`/memo/${id}`);
    return res.data;
  }

  // 메모삭제
  async delete(id) {
    const res = await axios.delete("/memo", {
      params: { memo_id: id },
    });
    return res.data;
  }
}
export default new HttpService();
