<script>
export default {


    mounted() {
    },

    props: {
        valueLabel: {
            type: String,
            required: false
        },

        money: {
            type: Boolean,
            required: false
        }

    },


    data() {
        return {
            rules: {
                required: value => !!value || "Campo obrigatório",
            },
        };

    },
    methods: {

    }
}
</script>


<template>

    <v-text-field variant="outlined" :prefix="valuePrefix" v-mask="valueMask" :label="valueLabel"
        :rules="[this.rules.required]" />
</template>
