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
        <v-row>
            <v-col>
                <!-- Campo de busca -->
                <v-text-field v-model="search" prepend-icon="mdi-car-search" placeholder="Digite o nome do cliente."
                    @input="filterItems" variant="outlined"></v-text-field>

                <!-- Tabela filtrada -->
                <v-data-table class="custom-header" :headers="headers" :items="filteredItems" item-key="id">
                    <template v-slot:[`item.actions`]="{ item }">
                        <v-btn icon :to="`/criarCliente/${item.id}`">
                            <v-icon>mdi-pencil</v-icon>
                        </v-btn>
                        <v-btn icon @click.prevent="deleteItem(item.id)">
                            <v-icon color="red">mdi-delete</v-icon>
                        </v-btn>
                    </template>
                </v-data-table>
            </v-col>
        </v-row>
    </v-container>
</template>

<script>
import OrderService from "../service/OrderService";

export default {
    data: () => ({
        headers: [
            { title: 'ID', value: 'id' },
            { title: 'Nome do Asegurado', value: 'ownerName' },
            { title: 'Nome do Carro', value: 'carName' },
            { title: 'Preço do Carro', value: 'carPrice' },
            { title: 'Nome do Atendente', value: 'memberName' },
            { title: 'Dia da Venda', value: 'orderDate' },
            { title: 'Preço da Mensalidade', value: 'orderPrice' },
            { title: 'Ações', value: 'actions' } //botoes que serão criados p ações
        ],
        items: [],
        filteredItems: [],
        search: '',
        searchFields: ['ownerName', 'carName', 'memberName'], // campos que serão filtrados
    }),

    mounted() {
        this.loadOrders();
    },

    methods: {
        formatarMoeda: valor =>
            new Intl.NumberFormat('pt-BR', {
                style: 'currency',
                currency: 'BRL',
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }).format(valor),

        async loadOrders() {
            try {
                const { data } = await OrderService.getAll();
                this.items = data.map(order => ({
                    id: order.id,
                    ownerName: order.ownerName,
                    carName: order.carName,
                    carPrice: this.formatarMoeda(order.carPrice),
                    memberName: order.memberName,
                    orderDate: order.orderDate,
                    orderPrice: this.formatarMoeda(order.orderPrice),
                }));
                this.filteredItems = [...this.items];
            } catch (error) {
                console.error("Erro ao carregar orders:", error);
            }
        },

        filterItems() {
            const query = this.search.toLowerCase().trim();

            if (!query) {
                this.filteredItems = [...this.items];
                return;
            }

            this.filteredItems = this.items.filter(item =>
                this.searchFields.some(field =>
                    item[field]?.toLowerCase().startsWith(query)
                )
            );
        },

        async deleteItem(id) {
            try {
                await OrderService.delete(id);
                console.log('Item deletado');
                this.loadOrders();
            } catch (error) {
                console.error('Erro ao deletar item', error);
            }
        }
    }
};
</script>
