<template>
  <v-container>
    <!-- Campos do formulário -->
    <PangareField v-model="orderDetails.carName" valueLabel="Nome do Carro" />
    <PangareField v-model="orderDetails.ownerName" valueLabel="Nome do Asegurado" />
    <PangareField v-model="orderDetails.memberName" valueLabel="Nome do Atendente" />

    <PangareField prefix="R$ " v-model="orderDetails.carPrice" valueLabel="Fipe do Carro" />
    <PangareField prefix="R$ " v-model="orderDetails.orderPrice" valueLabel="Preço da Mensalidade" />
    <PangareField v-model="orderDetails.orderDate" valueLabel="Data de Hoje" readonly />
    <!-- Botão de salvar -->
    <v-btn color="primary" @click="salvarPedido">Salvar</v-btn>

    <!-- Toast Notification -->
    <v-snackbar v-model="toast.visible" location="bottom end" variant="tonal" timeout="3000">
      <v-alert :type="toast.type" :title="toast.title" :text="toast.text" variant="tonal" />
    </v-snackbar>
  </v-container>
</template>

<script>
import PangareField from '../components/PangareField.vue'
import OrderService from '../service/OrderService'

export default {
  components: { PangareField },

  data() {
    return {
      orderDetails: {
        carName: '',
        carPrice: '0',
        ownerName: '',
        memberName: '',
        orderDate: new Date().toLocaleDateString('pt-BR'),
        orderPrice: '0',
      },
      toast: {
        visible: false,
        type: 'info',
        title: '',
        text: ''
      }
    }
  },

  methods: {
    /** Exibe notificação no canto superior direito */
    showToast(type, title, text) {
      this.toast = { visible: true, type, title, text }
    },

    /** Formata valores numéricos */
    formatarPreco(str) {
      return str.replace(/[^0-9.,]/g, '').toLocaleString('pt-BR')
    },

    /** Cria pedido */
    async create(payload) {
      try {
        await OrderService.create(payload)
        this.showToast('success', 'Sucesso!', 'Pedido salvo com sucesso!')
      } catch (err) {
        console.error(err)
        this.showToast('error', 'Erro!', 'Erro ao salvar pedido!')
      }
    },

    /** Atualiza pedido */
    async update(id, payload) {
      try {
        await OrderService.update(id, payload)
        this.showToast('success', 'Sucesso!', 'Pedido atualizado com sucesso!')
      } catch (err) {
        console.error(err)
        this.showToast('error', 'Erro!', 'Erro ao atualizar pedido!')
      }
    },

    /** Salvar/atualizar pedido */
    salvarPedido() {
      const camposObrigatorios = ['carName', 'carPrice', 'ownerName', 'memberName', 'orderPrice']
      const vazio = camposObrigatorios.find(campo => !this.orderDetails[campo])

      if (vazio) {
        this.showToast('warning', 'Atenção!', 'Preencha todos os campos!')
        return
      }

      const payload = {
        ...this.orderDetails,
        carPrice: this.formatarPreco(this.orderDetails.carPrice),
        orderPrice: this.formatarPreco(this.orderDetails.orderPrice)
      }

      const id = this.$route.params.id
      id ? this.update(id, payload) : this.create(payload)
    },

    async deleteItem(id) {

      try {
        OrderService.delete(id).then(() => {
          console.log('deletou suave')
          return;
        })
      } catch (err) {
        console.error('Deu erro. ', err)
        return;
      }
    },
  },

  async mounted() {
    const id = this.$route.params.id
    if (!id) {
      return;
    }

    try {
      const response = await OrderService.get(id)
      this.orderDetails = response.data

      if (!response.data.carName) {
        this.showToast('warning', 'Aviso!', 'Não existe usuário!')
      }
    } catch (err) {
      console.error(err)
      this.showToast('error', 'Erro!', 'Erro ao buscar pedido!')
    }
  }
}
</script>
