 
const numberRandom = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min
}

const generateNumber = async n => {
    let result = ''
    for (let i = 0; i < n; ++i) {
        result = result + `${await numberRandom(1, 9)}`
    }
    return Number(result)
}

export default generateNumber
