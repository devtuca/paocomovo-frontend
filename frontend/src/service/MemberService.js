import http from "../http_common";

class MemberService {
  getAll() {
    return http.get("/member");
  }

  getMember(id) {
    return http.get(`/member/${id}`);
  }

  create(memberDetails) {
    return http.post("/member", memberDetails);
  }


  update(id, data) {
    return http.put(`/member/${id}`, data);
  }

  delete(id) {
    return http.delete(`/member/${id}`);
  }
}

export default new MemberService();
