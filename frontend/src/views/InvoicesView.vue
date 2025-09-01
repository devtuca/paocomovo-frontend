<template>
  <v-container>
    <v-container>
      <v-data-table class="custom-header rounded" :headers="headers" :items="items" item-key="id">

        <template v-slot:[`item.actions`]="{ item }">
          <v-btn icon :to="`/invoices/${item.id}`">
            <v-icon color="green">mdi-check-circle</v-icon>
          </v-btn>
          <v-btn icon @click.prevent="deleteItem(item.id)">
            <v-icon color="red">mdi-close-circle</v-icon>
          </v-btn>
        </template>

      </v-data-table>
    </v-container>
  </v-container>


  <v-btn icon :to="`/invoices/`">
    <v-icon color="green">mdi-plus</v-icon>
  </v-btn>
</template>

<script>

import InvoiceService from '@/service/InvoiceService'

export default {

  methods: {

    async criarCliente() {
      try {

        InvoiceService.createCostumer(this.costumerDetails);
        alert('Cliente criado com sucesso!');

      } catch (error) {
        console.error('Erro ao criar cliente:', error);
      }
    },


    async loadInvoices() {
      try {
        const response = await InvoiceService.getAll();

        console.log('data:' + response);
        this.items = response.data.map(invoice => ({

          id: invoice.id,
          ownerName: invoice.ownerName,
          carName: invoice.carName,
          carSign: invoice.carSign,
          ownerCPF: invoice.ownerCPF,
          orderPrice: invoice.orderPrice,
          expiryDate: invoice.expiryDate,
          invoiceType: invoice.invoiceType,
          invoiceStatus: invoice.status,
        }));

        console.log(this.items)
      } catch (error) {
        console.error("Erro ao carregar orders:", error);
      }
    },
  },
  data() {
    return {
      headers:

        [

          { title: 'ID', value: 'id' },
          { title: 'Nome do Cliente', value: 'ownerName' },
          { title: 'Placa do Carro', value: 'carSign' },
          { title: 'CPF/CNPJ', value: 'ownerCPF' },
          { title: 'Preço da Mensalidade', value: 'orderPrice' },
          { title: 'Data de Vencimento', value: 'expiryDate' },
          { title: 'Tipo de Pagamento', value: 'invoiceType' },
          { title: 'Status', value: 'invoiceStatus' },
          { title: 'Ações', value: 'actions' }

        ],

      items: [],
    }
  },

  mounted() {
    this.loadInvoices();
  },
}
</script>