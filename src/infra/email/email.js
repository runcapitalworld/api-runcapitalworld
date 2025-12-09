import 'dotenv/config'

import { createTransport } from 'nodemailer'

const transporter = createTransport({
    host: 'smtp.titan.email',
    port: 465, // use 465 se quiser conexão SSL direta
    secure: true,
    auth: {
        user: 'runcapitalworld@runcapitalworld.com',
        pass: '$L14v24n11'
    },
    authMethod: 'LOGIN',
    logger: true, // logs básicos no console
    debug: true, // logs detalhados de SMTP
    tls: {
        rejectUnauthorized: false
    }
})

const sendEmail = async params => {
    try {

        let mailOptions = {
            from: 'runcapitalworld@runcapitalworld.com',
            to: params.to,
            subject: params.subject,
            html: params.html
        }

        const result = transporter.sendMail(mailOptions, error => {
            if (error) {
                console.log('Erro ao enviar e-mail:', error)
                return false
            }
            return true
        })
        console.log('E-mail enviado:', result)

    } catch (error) {
        console.log('Erro ao enviar e-mail:', error)
    }
}

export default sendEmail

sendEmail({
    to: 'flavio.guilherme@outlook.com.br',
    subject: 'Teste de envio de e-mail',
    html: '<h1>Este é um teste de envio de e-mail usando Node.js e Nodemailer!</h1>'
})