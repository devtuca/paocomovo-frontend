import http from "../http_common";
import AuthService from "@/service/AuthService"

class InvoiceService {

    createCostumer(costumerDetails) {
        console.log('enviando pro back: ' + costumerDetails)
        return http.post(`/payment/criar`, costumerDetails)
    }










    getAll() {
        this.verifyUser();
        return http.get("/payment");
    }

    verifyUser() {
        var autenticado = AuthService.isAuthenticated;
        if(!autenticado) {
            return http.get("/api/auth/login")
        }
        return autenticado;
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
