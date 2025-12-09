import crypto from 'crypto'

export async function generateShortHash () {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
    let hash = ''

    for (let i = 0; i < 8; i++) {
        const randomIndex = crypto.randomInt(0, characters.length)
        hash += characters[randomIndex]
    }
    return hash
}

