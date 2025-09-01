import http from "../http_common";

class InvoiceService {

    createCostumer(costumerDetails) {
        console.log('enviando pro back: ' + costumerDetails)
        return http.post(`/payment/criar`, costumerDetails)
    }










    getAll() {
        return http.get("/payment");
    }

    get(id) {
        return http.get(`/payment/${id}`);
    }

    create() {
        return http.post(`/payment/cliente`);
    }

    createFatura() {
        return http.post(`/payment/fatura`)
    }

    update(id, data) {
        return http.put(`/payment/${id}`, data);
    }

    delete(id) {
        return http.delete(`/payment/${id}`);
    }

}

export default new InvoiceService();
