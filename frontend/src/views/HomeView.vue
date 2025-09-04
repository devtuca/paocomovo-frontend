<template>
    <v-app>
        <!-- Cabeçalho -->
        <v-app-bar app color="primary" dark>
            <v-toolbar-title>Dashboard</v-toolbar-title>
        </v-app-bar>

        <!-- Layout com barra lateral e conteúdo principal -->
        <v-main>
            <v-container>
                <v-row>

                    <!-- Conteúdo principal -->

                    <v-col>
                        <v-icon color="blue" size="24">mdi-email</v-icon>
                        salve1
                    </v-col>

                    <v-col>
                        salve2
                    </v-col>

                    <v-col>
                        salve3
                    </v-col>

                    <v-col>
                        salve4
                    </v-col>

                    <v-col>
                        salve5
                    </v-col>

                </v-row>

            </v-container>
        </v-main>
    </v-app>
</template>

<script>
export default {
    name: 'HomePage',
};
</script>

<style scoped>
/* Estilos personalizados */
</style>
