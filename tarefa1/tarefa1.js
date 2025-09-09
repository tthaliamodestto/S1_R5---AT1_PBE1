const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());

app.post('/mensagem', (req, res) => {
    const { nome, idade, time } = req.body;

  try {
     const { mensagem } = req.body;
        console.log(nome, idade, time);
    
  } catch (error) {
    return res.status(500).json({ erro: 'É preciso preencher todos os campos obrigatórios' });
  }
    
   
    const fraseResposta = `Olá, ${nome}! Você tem ${idade} anos e torce para o ${time}!`;
    res.status(201).send(fraseResposta);
});


app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`);

});
