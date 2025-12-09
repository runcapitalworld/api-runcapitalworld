import winston from 'winston'

const tsFormat = () => new Date().toLocaleTimeString()

const logger = winston.createLogger({
    transports: [
        new winston.transports.Console({
            timestamp: tsFormat,
            colorize: true,
            level: 'info'
        })
    ]
})

export default logger
