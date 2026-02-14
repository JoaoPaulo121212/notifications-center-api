# 🔔 Real-Time Notification System

> Um microserviço de notificações em tempo real utilizando Node.js, Socket.io e arquitetura orientada a eventos.

![Badge Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Badge Express](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)
![Badge Socket.io](https://img.shields.io/badge/Socket.io-010101?style=for-the-badge&logo=socket.io&logoColor=white)

## 💻 Sobre o Projeto

Este projeto simula um sistema de monitoramento onde eventos críticos (como vendas aprovadas ou erros de sistema) são recebidos via **API REST** e transmitidos instantaneamente para um dashboard frontend via **WebSockets**, sem a necessidade de recarregar a página.

O sistema também implementa **persistência em memória**, garantindo que novos usuários conectados recebam o histórico recente de notificações.

### ✨ Funcionalidades

- **Comunicação Bidirecional:** Conexão em tempo real entre servidor e cliente usando Socket.io.
- **API Endpoint:** Rota HTTP POST para receber gatilhos de sistemas externos.
- **Histórico de Eventos:** Armazenamento em memória das últimas notificações (persiste ao refresh da página).
- **Interface Reativa:** Frontend simples com animações CSS e distinção visual de tipos de eventos (Sucesso/Erro).

## 🚀 Tecnologias

- **Backend:** Node.js, Express, Socket.io
- **Frontend:** HTML5, CSS3 (Animations), JavaScript Vanilla (Client-socket)
- **Ferramentas de Teste:** Thunder Client / Postman

## 📦 Como Rodar

### Pré-requisitos

Certifique-se de ter o [Node.js](https://nodejs.org/) instalado em sua máquina.

### Instalação

1. Clone o repositório:
```bash
git clone [https://github.com/JoaoPaulo121212/notifications-center-api.git](https://github.com/JoaoPaulo121212/notifications-center-api.git)
cd notifications-center-api
```
2. Instale as dependências:
```bash
npm install
```
3. Inicie o servidor:
```bash
node server.js
# O servidor rodará em http://localhost:3000
```
4. Abra o arquivo index.html em seu navegador.
