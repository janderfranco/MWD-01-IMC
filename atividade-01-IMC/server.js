const express = require('express');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/imc', (req, res) => {
  const peso = Number(req.body.peso);
  let altura = Number(req.body.altura);

  if (!Number.isFinite(peso) || !Number.isFinite(altura) || altura <= 0 || peso <= 0) {
    return res.status(400).json({ error: 'Peso e altura devem ser números positivos.' });
  }

  if (altura > 3) {
    altura = altura / 100;
  }

  const imc = peso / (altura * altura);
  const imcArredondado = Number(imc.toFixed(2));
  let classificacao = '';

  if (imc < 18.5) {
    classificacao = 'Magreza';
  } else if (imc <= 24.9) {
    classificacao = 'Normal';
  } else if (imc <= 30) {
    classificacao = 'Sobrepeso';
  } else {
    classificacao = 'Obesidade';
  }

  res.json({ imc: imcArredondado, classificacao });
});

app.listen(port, () => {
  console.log(`IMC API rodando em http://localhost:${port}`);
});
