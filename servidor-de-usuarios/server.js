const express = require("express");
const app = express();
const PORT = 3001;

app.get("/", (req, res) => {
  res.send("API de usuários rodando");
});

app.listen(PORT, () => {
  console.log(
    `[Projeto 1 - Servidor de Usuários] rodando com sucesso na porta ${PORT}`
  );
});
