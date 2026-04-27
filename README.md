# 🤖 Bot WhatsApp Profissional para Termux

Bot de WhatsApp completo para Termux com funcionalidades de criar figurinhas, baixar vídeos e muito mais!

## 📋 Funcionalidades

- ✅ Criar figurinhas (sticker) de imagens
- ✅ Baixar vídeos (Instagram, TikTok, YouTube)
- ✅ Reconhecimento de comandos
- ✅ Responder em grupos
- ✅ Responder em privado
- ✅ Comandos personalizáveis
- ✅ Suporte a múltiplos formatos

## 🚀 Instalação no Termux

### 1. Instalar dependências do sistema
```bash
pkg update && pkg upgrade
pkg install nodejs npm python ffmpeg git imagemagick
```

### 2. Clonar o repositório
```bash
cd /sdcard/Download
git clone https://github.com/joseviveiros-ops/bot-profissional.git
cd bot-profissional
git checkout bot-whatsapp-termux
```

### 3. Instalar dependências do npm
```bash
npm install
```

### 4. Executar o bot
```bash
npm start
```

## 📱 Como Usar

1. Ao rodar, aparecerá um **QR Code** no terminal
2. Abra o **WhatsApp** no seu celular
3. Vá em **Configurações > Conectados > Conectar um dispositivo**
4. Aponte a câmera para o QR Code
5. Pronto! Bot conectado!

## 🎨 Comandos Disponíveis

| Comando | Descrição |
|---------|-----------|
| `!sticker` ou `!fig` | Responda uma imagem com este comando para criar figurinha |
| `!toimg` | Converte figurinha para imagem |
| `!video` | Baixar vídeo do Instagram/TikTok (envie link) |
| `!youtube` | Baixar vídeo do YouTube |
| `!help` | Ver todos os comandos |
| `!ping` | Verificar se bot está online |

## 📁 Estrutura do Projeto

```
bot-profissional/
├── index.js              # Arquivo principal
├── config/
│   └── config.js         # Configurações
├── commands/
│   ├── sticker.js        # Criar figurinhas
│   ├── video.js          # Baixar vídeos
│   └── help.js           # Comando de ajuda
├── utils/
│   ├── logger.js         # Sistema de logs
│   └── helpers.js        # Funções auxiliares
├── sessions/             # Sessões de conexão
└── downloads/            # Vídeos baixados
```

## ⚙️ Configuração Avançada

### Editar resposta automática
Abra o arquivo `commands/help.js` e personalize os comandos

### Adicionar novos comandos
1. Crie um arquivo em `commands/seu-comando.js`
2. Exporte a função
3. Importe em `index.js`

## 🐛 Troubleshooting

**Erro: FFmpeg não encontrado**
```bash
pkg install ffmpeg
```

**Erro: Não consegue baixar vídeos**
- Verifique sua conexão
- Tente usar um link diferente

**Bot desconecta rapidamente**
- Verifique os logs
- Reconecte pelo QR Code

## 📞 Suporte

Dúvidas? Abra uma issue no repositório!

## 📄 Licença

MIT License - veja LICENSE para mais detalhes
