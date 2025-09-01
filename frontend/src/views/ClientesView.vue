<style>
/* Para Vuetify 3.x */
.custom-header thead th {
    background-color: #1976d2 !important;
    color: white !important;
    font-size: 16px !important;
    text-align: center !important;
}
</style>


<template>
    <v-container>
        <v-data-table class="custom-header" :headers="headers" :items="items" item-key="id">

            <template v-slot:[`item.actions`]="{ item }">
                <v-btn icon :to="`/criarCliente/${item.id}`">
                    <v-icon>mdi-pencil</v-icon>
                </v-btn>
                <v-btn icon @click.prevent="deleteItem(item.id)">
                    <v-icon color="red">mdi-delete</v-icon>
                </v-btn>
            </template>

        </v-data-table>
    </v-container>
</template>

<script>
import OrderService from "../service/OrderService";

export default {
    data() {
        return {
            headers:

                [
                    { title: 'ID', value: 'id' },
                    { title: 'Nome do Asegurado', value: 'ownerName' },
                    { title: 'Nome do Carro', value: 'carName' },
                    { title: 'Preço do Carro', value: 'carPrice' },
                    { title: 'Nome do Atendente', value: 'memberName' },
                    { title: 'Dia da Venda', value: 'orderDate' },
                    { title: 'Preço da Mensalidade', value: 'orderPrice' },
                    { title: 'Ações', value: 'actions' }
                ],

            items: [],

        };
    },

    mounted() {
        this.loadOrders();
    },
    methods: {

        formatarMoeda(valor) {
            return new Intl.NumberFormat('pt-BR', {
                style: 'currency',
                currency: 'BRL',
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }).format(valor);
        },

        async loadOrders() {
            try {
                const response = await OrderService.getAll();

                this.items = response.data.map(order => ({
                    id: order.id,
                    ownerName: order.ownerName,
                    carName: order.carName,
                    carPrice: this.formatarMoeda(order.carPrice),
                    memberName: order.memberName,
                    orderDate: order.orderDate,
                    orderPrice: this.formatarMoeda(order.orderPrice),
                }));
            } catch (error) {
                console.error("Erro ao carregar orders:", error);
            }
        },

        deleteItem(id) {
            try {
                OrderService.delete(id).then(() => {
                    console.log('deu certo, e deletou')
                });
                this.loadOrders();

            } catch (error) {
                console.error('deu erro', error)
                return;
            }
            finally {
                this.loadOrders();
            }
        }
    }
};
</script>
