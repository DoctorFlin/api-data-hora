const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

const PORT = 3000;

// ROTA PRINCIPAL
app.get('/', (req, res) => {
  res.send('API funcionando 🚀');
});

// ROTA DATA E HORA
app.get('/data-hora', (req, res) => {
  const agora = new Date();

  res.json({
    data: agora.toLocaleDateString(),
    hora: agora.toLocaleTimeString()
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});