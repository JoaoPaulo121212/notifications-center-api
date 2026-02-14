const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
    cors: { origin: "*", methods: ["GET", "POST"] }
});

const historicoNotificacoes = []; 

io.on('connection', (socket) => {
    console.log(`Cliente conectado: ${socket.id}`);

    console.log('Enviando histórico com tamanho:', historicoNotificacoes.length);
    socket.emit('historico_inicial', historicoNotificacoes);

    socket.on('disconnect', () => {
        console.log(`Cliente desconectado ${socket.id}`);
    });
});

app.post('/api/evento', (req, res) => {
    const { mensagem, tipo } = req.body;
    
    const novaNotificacao = {
        mensagem,
        tipo,
        timestamp: new Date()
    };

    historicoNotificacoes.unshift(novaNotificacao);

    if (historicoNotificacoes.length > 50) historicoNotificacoes.pop();

    io.emit('nova_notificacao', novaNotificacao);

    console.log('Notificação salva e enviada. Total no histórico:', historicoNotificacoes.length);
    return res.status(200).json({ status: 'Enviado com sucesso' });
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});