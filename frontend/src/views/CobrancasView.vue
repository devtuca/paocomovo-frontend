<template>
    <div>
        <nav>
            <ul class="menu">
                <li @click="currentView = 'list'">Listar Cobranças</li>
                <li @click="currentView = 'home'">Início</li>
            </ul>
        </nav>

        <div v-if="currentView === 'home'">
            <h2>Bem-vindo!</h2>
            <p>Clique em "Listar Cobranças" para ver as cobranças de um cliente.</p>
        </div>

        <div v-if="currentView === 'list'">
            <h2>Cobranças do Cliente {{ customerId }}</h2>
            <input v-model="customerId" placeholder="Digite o externalReference" />
            <button @click="buscarPagamentos">Buscar</button>

            <ul v-if="payments.length">
                <li v-for="payment in payments" :key="payment.id">
                    <strong>ID:</strong> {{ payment.id }} |
                    <strong>Status:</strong> {{ payment.status }} |
                    <strong>Valor:</strong> {{ payment.transaction_amount }} {{ payment.currency_id }}
                </li>
            </ul>
            <p v-else>Nenhuma cobrança encontrada.</p>
            <p v-if="error" class="error">Erro: {{ error }}</p>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            currentView: 'home',
            customerId: '',
            payments: [],
            error: ''
        }
    },
    methods: {
        async buscarPagamentos() {
            this.error = ''
            this.payments = []
            try {
                const response = await fetch(`/api/mp/payments?externalReference=${encodeURIComponent(this.customerId)}`);
                if (!response.ok) throw new Error(`Status: ${response.status}`);
                this.payments = await response.json();
            } catch (err) {
                this.error = err.message;
            }
        }
    }
}
</script>

<style scoped>
.menu {
    list-style: none;
    padding: 0;
    display: flex;
    gap: 10px;
}

.menu li {
    cursor: pointer;
    padding: 5px 10px;
    background: #007bff;
    color: white;
    border-radius: 4px;
}

.menu li:hover {
    background: #0056b3;
}

.error {
    color: red;
}
</style>