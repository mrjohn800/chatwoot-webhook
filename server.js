const express = require("express");
const bodyParser = require("body-parser");
const axios = require("axios");

const app = express();
app.use(bodyParser.json());

// URL da API do WhatsApp que você vai usar (pode ser WATI, UltraMsg, etc.)
const WHATSAPP_API_URL = "https://api.whatsapp.com/send";
const DESTINO = "5511999999999"; // número da Carla (coloque no formato internacional)

app.post("/webhook", async (req, res) => {
  try {
    const payload = req.body;

    // Extrair dados da conversa
    const conversa = payload.conversation || {};
    const mensagens = payload.messages || [];

    let texto = `📋 Transcrição da conversa:\n\n`;
    mensagens.forEach((msg) => {
      texto += `👤 ${msg.sender?.name || "Usuário"}: ${msg.content}\n`;
    });

    // Enviar via API do WhatsApp (exemplo genérico)
    await axios.post(WHATSAPP_API_URL, {
      to: DESTINO,
      message: texto
    });

    console.log("Transcrição enviada com sucesso!");
    res.sendStatus(200);
  } catch (err) {
    console.error("Erro:", err.message);
    res.sendStatus(500);
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Webhook rodando na porta ${PORT}`));
