# 📋 Task Manager App

Aplicativo mobile de gerenciamento de tarefas (To-Do List) desenvolvido em **React Native** com **TypeScript**, utilizando **Expo**. Permite criar, editar, concluir e excluir tarefas, com suporte a prioridade, categoria, data de vencimento, busca, filtros e modo escuro — com persistência local dos dados no dispositivo.

## ✨ Funcionalidades

- ✅ Criar, editar e excluir tarefas
- ✅ Marcar tarefas como concluídas ou reabri-las
- 🏷️ Categorias personalizadas (ex: Trabalho, Estudos, Casa)
- 🔴🟠🟢 Níveis de prioridade (Alta, Média, Baixa)
- 📅 Data de vencimento, com indicação visual de tarefas atrasadas
- 🔍 Busca por título ou categoria
- 🧭 Filtros por status (Todas, Pendentes, Concluídas)
- 🌙 Modo escuro (Dark Mode), com preferência salva no dispositivo
- 👉 Exclusão por gesto de arrastar (swipe to delete)
- 📊 Tela de resumo com estatísticas gerais e por prioridade
- 💾 Persistência local com AsyncStorage (os dados continuam salvos mesmo após fechar o app)

## 🛠️ Tecnologias utilizadas

- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [React Navigation](https://reactnavigation.org/) (Bottom Tabs + Native Stack)
- [AsyncStorage](https://github.com/react-native-async-storage/async-storage)
- [React Native Gesture Handler](https://docs.swmansion.com/react-native-gesture-handler/) (swipe to delete)
- [React Native Community DateTimePicker](https://github.com/react-native-datetimepicker/datetimepicker)
- Context API (gerenciamento do tema claro/escuro)

## 📂 Estrutura do projeto

```
src/
  ├── types/          Tipagem de tarefas e de rotas de navegação
  ├── constants/       Paletas de cores e metadados de prioridade
  ├── context/         Contexto de tema (modo claro/escuro)
  ├── utils/           Funções utilitárias (persistência, formatação de datas)
  ├── components/      Componentes reutilizáveis (botão, input, card, badges...)
  ├── screens/         Telas do aplicativo
  └── routes/          Configuração de navegação (Tabs + Stack)
```

## 🚀 Como rodar o projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado
- App **Expo Go** instalado no celular ([Android](https://play.google.com/store/apps/details?id=host.exp.exponent) / [iOS](https://apps.apple.com/app/expo-go/id982107779))

### Passo a passo

```bash
# Clone o repositório
git clone https://github.com/gMiranda14/task-manager-app.git

# Entre na pasta do projeto
cd task-manager-app

# Instale as dependências
npm install

# Inicie o projeto
npx expo start
```

Escaneie o QR Code exibido no terminal com o app **Expo Go** (Android) ou com a câmera nativa (iOS), estando na mesma rede Wi-Fi que o computador.

## 📱 Screenshots

_Em breve._

## 📄 Licença

Este projeto está sob a licença especificada no arquivo [LICENSE](./LICENSE).

## 👤 Autor

Desenvolvido por [gMiranda14](https://github.com/gMiranda14).