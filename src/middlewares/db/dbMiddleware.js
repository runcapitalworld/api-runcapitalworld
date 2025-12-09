import dbConnect from '../../infra/db/dbConnect.js' // Ajuste o caminho conforme necessário

const dbMiddleware = async (req, res, next) => {
    try {
        await dbConnect() // Garante que a conexão está ativa
        next() // Passa a requisição para a próxima middleware ou rota
    } catch (error) {
        console.error('Erro ao conectar ao MongoDB:', error)
        return res.status(500).json({ error: 'Erro ao conectar ao banco de dados' })
    }
}

export default dbMiddleware
