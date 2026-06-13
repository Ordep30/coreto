# Coreto — Cultura viva perto de você

## Integrantes
- Pedro Silva

## Problema social escolhido

Artistas e grupos culturais da periferia (saraus, rodas de samba, batalhas de rap, shows independentes) realizam eventos frequentemente mas não têm acesso a divulgação. Redes sociais como Instagram favorecem quem pode pagar por impulsionamento, deixando a cultura popular de bairro invisível para a própria comunidade.

O Coreto é um aplicativo que funciona como um mural digital comunitário, onde qualquer pessoa pode cadastrar e descobrir eventos culturais do seu bairro, sem algoritmo e sem custo.

## Funcionalidades

- Listar eventos culturais cadastrados
- Filtrar eventos por tipo (Sarau, Roda de Samba, Batalha de Rap, Show, Outro)
- Cadastrar novo evento
- Ver detalhes de um evento
- Editar evento existente
- Remover evento
- Dados salvos localmente com SQLite (funciona offline)

## Tecnologias utilizadas

- React Native com Expo
- React Navigation (Stack Navigator + Bottom Tab Navigator)
- expo-sqlite
- @react-native-picker/picker

## Como rodar o projeto

### Pré-requisitos

- Node.js instalado
- App Expo Go instalado no celular

### Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/coreto.git
cd coreto

# Instale as dependências
npm install

# Rode o projeto
npx expo start
```

Escaneie o QR Code com o Expo Go para abrir no celular, ou pressione `a` para abrir no emulador Android.

## Estrutura do projeto

```
coreto/
├── App.js
├── src/
│   ├── database/
│   │   └── db.js
│   ├── screens/
│   │   ├── FeedScreen.js
│   │   ├── DetalheScreen.js
│   │   └── FormularioScreen.js
│   ├── components/
│   │   └── EventoCard.js
│   └── navigation/
│       └── AppNavigator.js
└── README.md
```
