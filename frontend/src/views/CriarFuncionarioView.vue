<template>

  <PangareField v-model="memberDetails.memberName" valueLabel="Nome do Funcionário" />
  <PangareField v-model="memberDetails.totalClientes" valueLabel="Clientes ativos" readonly />
  <PangareField v-model="memberDetails.totalVendido" valueLabel="Total vendido" readonly />

  <v-snackbar v-model="toast.visible" location="bottom end" variant="tonal" timeout="3000">
    <v-alert :type="toast.type" :title="toast.title" :text="toast.text" variant="tonal" />
  </v-snackbar>
  <v-btn color="primary" @click="salvarPedido">Salvar</v-btn>
  <v-container class="d-flex gap-16 rounded-xl">

    <v-card class="w-64 mx-auto" width="600" height="275" elevation="">
      <!-- Foto -->
      <v-img :src="imgSrc" alt="Logo Vendas" height="150" />

      <!-- Informações -->
      <v-card-title class="text-h6 gap-4">Resumo de Vendas</v-card-title>
      <v-card-text>
        <div class="d-flex justify-space-between mb-2">
          <span class="font-weight-bold">
            Total clientes:
          </span>
          <span>
            {{ memberDetails.totalClientes }}
          </span>
        </div>
        <div class="d-flex justify-space-between">
          <span class="font-weight-bold">Líquido:</span>
          <span> {{ memberDetails.totalVendido }}</span>
        </div>
      </v-card-text>
    </v-card>

  </v-container>

</template>

<script>
import vendasImg from '@/assets/vendas.jpg'
import MemberService from '../service/MemberService'
import PangareField from '@/components/PangareField.vue'

export default {

  components: {
    PangareField,
  },

  methods: {
    showToast(type, title, text) {
      this.toast = { visible: true, type, title, text }
    },

    formatarNumero(str) {
      return str.toLocateString('pt-br')
    },

    formatarMoeda(valor) {
      return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }).format(valor);
    }

  },
  data() {
    return {
      toast: {
        visible: false,
        type: 'info',
        title: '',
        text: ''
      },
      imgSrc: vendasImg,
      memberDetails: {
        memberName: '',
        totalVendido: '0',
        totalClientes: '0',
      }
    }
  },

  async mounted() {
    const id = this.$route.params.id
    if (!id) {
      return;
    }

    try {
      await MemberService.getMember(id).then(response => {
        this.memberDetails = response.data
        this.memberDetails.totalVendido = this.formatarMoeda(response.data.totalVendido)
        console.log('RESPONSE DATA:' + response.data)
        console.log('total vendido: ' + response.data.totalVendido)

        if (!response.data.totalClientes) {
          this.showToast('warning', 'Aviso!', 'Não existe usuário!')
          return;
        }
      });

    } catch (err) {
      console.error(err)
      this.showToast('error', 'Erro!', 'Erro ao buscar pedido!')
      return;
    }
  }
}
</script>
