import React from "react";
import { NavigationContainer, DarkTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { colors } from "../theme/colors";

import LoginScreen from "../screens/LoginScreen";
import SuporteScreen from "../screens/SuporteScreen";
import ConfirmacaoScreen from "../screens/ConfirmacaoScreen";

import OperadorHomeScreen from "../screens/OperadorHomeScreen";
import NovaProducaoScreen from "../screens/NovaProducaoScreen";
import RegistrarProducaoScreen from "../screens/RegistrarProducaoScreen";
import ParadaScreen from "../screens/ParadaScreen";
import FinalizarProducaoScreen from "../screens/FinalizarProducaoScreen";
import StatusProcessoScreen from "../screens/StatusProcessoScreen";
import OrdemServicoScreen from "../screens/OrdemServicoScreen";

import ManutencaoHomeScreen from "../screens/ManutencaoHomeScreen";
import ChamadoDetalheScreen from "../screens/ChamadoDetalheScreen";
import HistoricoOSScreen from "../screens/HistoricoOSScreen";
import HistoricoOSMaquinaScreen from "../screens/HistoricoOSMaquinaScreen";

import AdmHomeScreen from "../screens/AdmHomeScreen";
import MonitoramentoMaquinasScreen from "../screens/MonitoramentoMaquinasScreen";
import MaquinaDetalheAdmScreen from "../screens/MaquinaDetalheAdmScreen";
import RelatorioMaquinasScreen from "../screens/RelatorioMaquinasScreen";
import RelatorioDetalheScreen from "../screens/RelatorioDetalheScreen";

const Stack = createNativeStackNavigator();

const navTheme = {
  ...DarkTheme,
  colors: { ...DarkTheme.colors, background: colors.bg, card: colors.bg },
};

export default function AppNavigator() {
  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Suporte" component={SuporteScreen} />
        <Stack.Screen name="Confirmacao" component={ConfirmacaoScreen} />

        {/* Perfil Produção */}
        <Stack.Screen name="OperadorHome" component={OperadorHomeScreen} />
        <Stack.Screen name="NovaProducao" component={NovaProducaoScreen} />
        <Stack.Screen name="RegistrarProducao" component={RegistrarProducaoScreen} />
        <Stack.Screen name="Parada" component={ParadaScreen} />
        <Stack.Screen name="FinalizarProducao" component={FinalizarProducaoScreen} />
        <Stack.Screen name="StatusProcesso" component={StatusProcessoScreen} />
        <Stack.Screen name="OrdemServico" component={OrdemServicoScreen} />

        {/* Perfil Mecânica / Manutenção */}
        <Stack.Screen name="ManutencaoHome" component={ManutencaoHomeScreen} />
        <Stack.Screen name="ChamadoDetalhe" component={ChamadoDetalheScreen} />
        <Stack.Screen name="HistoricoOS" component={HistoricoOSScreen} />
        <Stack.Screen name="HistoricoOSMaquina" component={HistoricoOSMaquinaScreen} />

        {/* Perfil ADM / Gestor */}
        <Stack.Screen name="AdmHome" component={AdmHomeScreen} />
        <Stack.Screen name="MonitoramentoMaquinas" component={MonitoramentoMaquinasScreen} />
        <Stack.Screen name="MaquinaDetalheAdm" component={MaquinaDetalheAdmScreen} />
        <Stack.Screen name="RelatorioMaquinas" component={RelatorioMaquinasScreen} />
        <Stack.Screen name="RelatorioDetalhe" component={RelatorioDetalheScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
