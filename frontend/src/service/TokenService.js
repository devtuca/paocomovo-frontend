import { jwtDecode } from "jwt-decode"
const TOKEN_EXPIRY_SKEW = 1;

class TokenService {

    isTokenExpired(token) {
        if (!token) return true;

        try {
            const { exp } = jwtDecode(token);
            if (!exp) return true;

            const currentTime = Date.now() / 1000;
            return exp < (currentTime + TOKEN_EXPIRY_SKEW);
        } catch (e) {
            console.error('Token inválido:', e);
            return true;
        }
    }
}
export default new TokenService();