# DataPrint Automate — Protótipo (Computador de Bordo)

Protótipo mobile em **React Native / Expo** do sistema **DataPrint Automate (DPA)**.
Pensado para rodar num celular fixado na máquina, simulando um computador de bordo.

Linguagem visual inspirada no Waze: indicadores em tempo real, semáforo de status
(verde = operando, âmbar = manutenção, vermelho = parado), cronômetros ao vivo e uma
barra de "rota" mostrando o progresso do lote de produção como se fosse uma viagem.

> Dados 100% mockados (fixos), sem backend — feito apenas para apresentar a ideia.

> Projeto alinhado à **Expo SDK 54** (React Native 0.81 / React 19), compatível com a
> versão atual do app Expo Go. Se o Expo Go do seu celular for atualizado para uma SDK
> mais nova no futuro, rode `npx expo install --fix` para realinhar as versões.

## Como rodar no Expo Go

1. Instale o [Expo Go](https://expo.dev/go) no seu celular (Android ou iOS).
2. No computador, dentro da pasta do projeto:
   ```bash
   npm install
   npx expo start
   ```
3. Escaneie o QR Code que aparece no terminal/navegador com o app **Expo Go**
   (Android: dentro do próprio Expo Go; iOS: pela câmera nativa).
4. O app abre na tela de **Login**.

## Perfis de acesso (tela de login)

Escolha o tipo de login antes de entrar (matrícula/senha são apenas visuais no protótipo):

- **Produção** → painel do operador na máquina (parar, produzir, registrar produção,
  nova produção, finalizar produção, status do processo, abrir ordem de serviço).
- **Mecânica** → lista de chamados de manutenção em aberto, aceitar chamado, finalizar
  manutenção, histórico de O.S.
- **ADM** → painel do gestor com visão geral da planta, monitoramento das máquinas e
  relatório de eficiência por máquina.

## Estrutura do projeto

```
App.js                        # entry point
src/
  theme/                       # cores, tipografia, espaçamentos
  data/mockData.js             # dados fixos (máquinas, chamados, usuários)
  context/AppContext.js        # estado global (login, máquina, cronômetro, chamados)
  components/                  # componentes reutilizáveis (botões, cards, badges...)
  screens/                     # uma tela por arquivo
  navigation/AppNavigator.js   # rotas (React Navigation - stack)
```

## Próximos passos sugeridos (fora do escopo deste protótipo)

- Conectar `AppContext` a uma API real (hoje toda a lógica já está isolada ali,
  bastando trocar os mocks por chamadas de rede).
- Dashboard gerencial completo (gráficos de OEE, ranking de máquinas).
- Módulo de auditoria e cadastro de usuários completo.
- Rastreabilidade do lote (histórico detalhado por matéria-prima).
