const express = require('express');
const app = express();
const PORT = 8082;

app.use(express.json());

app.post('/soma', (req, res) => {
    const { num1, num2, num3 } = req.body;
 
    try {
        const { soma } = req.body;
        console.log(num1, num2, num3);

    } catch (error) {
        return res.status(500).json({ erro: 'É necessário os 3 números (num1, num2, num3).' });
    }
   
    const resultado = num1 + num2 + num3;
    res.status(201).json({ resultado: resultado });

});

app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`);

});
