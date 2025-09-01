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
                <v-btn icon :to="`/criarFuncionario/${item.id}`">
                    <v-icon>mdi-plus</v-icon>
                </v-btn>
                <v-btn icon @click="deleteItem(item)">
                    <v-icon color="red">mdi-delete</v-icon>
                </v-btn>
            </template>

        </v-data-table>
    </v-container>
</template>

<script>
import MemberService from "../service/MemberService";

export default {
    data() {
        return {
            headers:

                [
                    { title: 'ID', value: 'id' },
                    { title: 'Nome do Funcionario', value: 'memberName' },
                    { title: 'Clientes ativo ', value: 'totalCustomers' },
                    { title: 'Total vendido', value: 'totalSolded' },
                    { title: 'Ações', value: 'actions' }
                ],

            items: []
        };
    },
    mounted() {
        this.loadMembers();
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
        async update(id, payload) {
            try {
                await MemberService.update(id, payload)
                this.showToast('success', 'Sucesso!', 'Pedido atualizado com sucesso!')
            } catch (err) {
                console.error(err)
                this.showToast('error', 'Erro!', 'Erro ao atualizar pedido!')
            }
        },

        async loadMembers() {
            try {
                const response = await MemberService.getAll();

                this.items = response.data.map(member => ({
                    id: member.id,
                    memberName: member.memberName,
                    orderDate: member.orderDate,
                    totalCustomers: member.totalClientes,
                    totalSolded: this.formatarMoeda(member.totalVendido)

                }));
            } catch (error) {
                console.error("Erro ao carregar orders:", error);
            }
        }
    }
};
</script>
