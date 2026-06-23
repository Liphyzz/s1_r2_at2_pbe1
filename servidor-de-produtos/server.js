const express = require("express");
const app = express();
const PORT = 3002;

app.get("/", (req, res) => {
  res.send("API de produtos rodando");
});

app.listen(PORT, () => {
  console.log(
    `[Projeto 2 - Servidor de Produtos] rodando com sucesso na porta ${PORT}`,
  );
});
