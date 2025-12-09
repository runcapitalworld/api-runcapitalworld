import 'dotenv/config'

import mongoose from 'mongoose'

const host = process.env.DB_HOST_LOCAL
const user = process.env.DB_USER_LOCAL
const password = process.env.DB_PASSWORD_LOCAL
const database = process.env.DB_NAME
const port = process.env.DB_PORT_LOCAL
let connectionUri = process.env.DB_URI

if (process.env.ENVIRONMENT === 'local') {
    connectionUri = `mongodb://${user}:${password}@${host}:${port}/${database}?authSource=admin`
}

const dbConnect = async () => {
    if (mongoose.connection.readyState >= 1) {
        return
    }

    await mongoose.connect(connectionUri)
    console.log('Conectado ao MongoDB com sucesso')
}

await dbConnect()

export default dbConnect