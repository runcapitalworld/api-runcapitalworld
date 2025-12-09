import CodeActivation from '../templates/CodeActivation.js'
import EmailSend from './email.js'
import RecoverPasswordCode from '../templates/RecoverPasswordCode.js'

const sendEmail = async params => {
    let mailOptions = {
        to: params.email,
        subject: 'Código de ativação de conta',
        html: await CodeActivation(params)
    }

    if (params?.recoverPassword) {
        mailOptions = {
            to: params.email,
            subject: 'Código de recuperação de senha',
            html: await RecoverPasswordCode(params)
        }
    }

    await EmailSend(mailOptions)
}

export default sendEmail
