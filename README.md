# CallFriends 📱💬

Aplicativo de chamada P2P com chat em tempo real usando WebRTC, Socket.IO e Node.js.

## ✨ Funcionalidades

- 📹 **Vídeo chamada P2P** - Comunicação direta entre pares
- 💬 **Chat em tempo real** - Mensagens instantâneas
- 👥 **Múltiplos participantes** - Até N pessoas na mesma sala
- 🔗 **Link compartilhável** - Convide amigos com um simples link
- 🔒 **Sem servidor de armazenamento** - Comunicação direta
- 🎨 **Interface moderna** - Design responsivo e intuitivo
- ⚡ **Conexão automática** - Detecção e reconexão automática

## 🛠️ Instalação

### Pré-requisitos
- Node.js 14+
- npm ou yarn
- Navegador moderno com suporte a WebRTC

### Passos

1. **Clone ou extraia o projeto**
```bash
cd callfriends
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure as variáveis de ambiente**
```bash
# Já existe um .env padrão, mas você pode editar:
cat .env
# PORT=3000
```

4. **Inicie o servidor**
```bash
npm start
```

Ou em modo desenvolvimento (com reload automático):
```bash
npm run dev
```

5. **Acesse a aplicação**
- Abra seu navegador em: `http://localhost:3000`

## 🚀 Como Usar

### Iniciar uma Sala
1. Digite seu nome
2. (Opcional) Adicione uma foto de perfil
3. Clique em "Salvar Perfil e Entrar"

### Convide Amigos
1. Clique no botão **"📋 Copiar Link"** na lateral
2. Compartilhe o link com seus amigos via WhatsApp, Email, etc.
3. Quando clicarem no link, entram na mesma sala

### Iniciar Vídeo
1. Clique em **"📹 Iniciar Vídeo"**
2. Autorize acesso à câmera e microfone
3. Compartilhe o link para que outros se juntem
4. Todos os conectados receberão o vídeo automaticamente

### Chat
1. Digite sua mensagem no campo de entrada
2. Pressione Enter ou clique em "Enviar"
3. Todos na sala veem a mensagem em tempo real

## 📊 Endpoints da API

### Health Check
```
GET /health
```
Retorna o status do servidor

### Estatísticas
```
GET /stats
```
Retorna informações sobre salas e usuários conectados

## 🔌 Eventos Socket.IO

### Cliente → Servidor

- **join-room** - Entrar em uma sala
- **offer** - Oferta WebRTC
- **answer** - Resposta WebRTC
- **ice-candidate** - Candidato ICE
- **signal-message** - Mensagem de sinalização
- **ping** - Keepalive

### Servidor → Cliente

- **user-joined** - Novo usuário entrou
- **users-in-room** - Lista de usuários na sala
- **offer** - Recebeu oferta WebRTC
- **answer** - Recebeu resposta WebRTC
- **ice-candidate** - Recebeu candidato ICE
- **user-left** - Usuário saiu
- **pong** - Resposta ao keepalive

## 🗂️ Estrutura de Arquivos

```
callfriends/
├── index.html          # Interface web
├── server.js           # Servidor Node.js com Socket.IO
├── package.json        # Dependências
├── .env               # Variáveis de ambiente
├── .gitignore         # Arquivos ignorados pelo git
└── README.md          # Este arquivo
```

## 🌐 Deploy

### Heroku
```bash
heroku create seu-app-name
git push heroku main
```

### DigitalOcean / AWS / Google Cloud
1. Faça upload dos arquivos
2. Instale Node.js no servidor
3. Execute `npm install && npm start`

### Docker
```bash
docker build -t callfriends .
docker run -p 3000:3000 callfriends
```

## 🔒 Segurança

- Comunicação P2P: dados não passam pelo servidor
- Socket.IO com CORS configurado
- Validação básica de entrada
- HTTPS recomendado para produção

## 📝 Notas Importantes

- A primeira conexão pode levar alguns segundos (negociação ICE)
- Alguns ISPs bloqueiam certos portos P2P - neste caso, use TURN servers
- Para usar em produção, configure um TURN server no servidor Node.js
- O servidor é apenas para sinalização - o vídeo passa direto entre pares

## 🐛 Troubleshooting

### Não consigo ver o vídeo
- Verifique permissões de câmera/microfone
- Teste em outro navegador
- Certifique-se que ambas as pessoas clicaram em "Iniciar Vídeo"

### Conexão instável
- Verifique sua conexão com a internet
- Tente usar 2.4GHz Wi-Fi em vez de 5GHz
- Reinicie o navegador

### Erro "Conexão recusada"
- Verifique se o servidor Node.js está rodando
- Confirme que está usando a porta correta (padrão 3000)
- Teste: `curl http://localhost:3000/health`

## 📚 Recursos Úteis

- [WebRTC MDN](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API)
- [Socket.IO Docs](https://socket.io/docs/)
- [PeerJS](https://peerjs.com/)

## 📄 Licença

MIT

## 👨‍💻 Contribuindo

Sugestões e melhorias são bem-vindas!

---

**Desenvolvido com ❤️ para comunicação livre e descentralizada**
