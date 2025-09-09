const express = require('express');
const app = express();
const PORT = 8083;

app.use(express.json());

app.post('/login', (req, res) => {
    const { usuario, senha } = req.body;

try {
        const usuarioCorreto = 'admin';
    const senhaCorreta = 'senha123';

} catch (error) {
    res.status(500).json({ erro: `Credenciais inválidas para ${usuario}` });
}
   
  res.status(200).json({ mensagem: 'Login bem-sucedido!' });
    
    
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`);

});
