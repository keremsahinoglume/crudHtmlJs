import { DivCreate } from "./divCreate.js"

let dataBase = []
const formData = document.getElementById('userForm')
formData.addEventListener('submit', push)

function push(e) {
    e.preventDefault()


    const name = e.target[0].value
    const surname = e.target[1].value
    const age = e.target[2].value

    DivCreate(name, surname, age)



    turnObject(name, surname, age)

}

const turnObject = (n, s, a) => {

    const obj = {
        name: n,
        surname: s,
        age: a
    }

    setStorage(obj)
}

function setStorage(value) {
    const localData = localStorage.getItem('List')


    if (!localData) {
        dataBase.push(value)
        localStorage.setItem('List', JSON.stringify(dataBase))

        console.log('eklendi')
    } else {

        const storageString = localStorage.getItem('List')
        const storageParse = JSON.parse(storageString)
        storageParse.push(value)
        localStorage.setItem('List', JSON.stringify(storageParse))

    }

    document.getElementById("resetButon").click();

}

