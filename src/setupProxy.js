// src/setupProxy.js
// Carregado automaticamente pelo react-scripts — NÃO precisa importar em nenhum lugar.
// Redireciona /api/* → https://ti323.onrender.com/api/*

const { createProxyMiddleware } = require("http-proxy-middleware");

module.exports = function (app) {
  app.use(
    "/api",
    createProxyMiddleware({
      target: "https://ti323.onrender.com",
      changeOrigin: true,   // obrigatório para HTTPS externo
      secure: true,         // valida o certificado SSL do Render
      logLevel: "debug",    // mostra cada redirect no terminal do npm start
    })
  );
};
