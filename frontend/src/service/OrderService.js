import http from "../http_common";


class OrderService {

  getAll() {
    return http.get("/orders");
  }

  get(id) {
    return http.get(`/orders/${id}`);
  }

  create(orderDetails) {
    return http.post("/orders", orderDetails);
  }

  update(id, data) {
    return http.put(`/orders/${id}`, data);
  }

  delete(id) {
    return http.delete(`/orders/${id}`);
  }

}

export default new OrderService();
