const express = require("express");
const app = express();
const PORT = 3003;

app.get("/", (req, res) => {
  res.send("API de pedidos rodando");
});

app.listen(PORT, () => {
  console.log(
    `[Projeto 3 - Servidor de Pedidos] rodando com sucesso na porta ${PORT}`,
  );
});
