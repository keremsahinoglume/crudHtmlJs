import { DivCreate } from "./divCreate.js";



window.addEventListener('load', () => {
    const localData = localStorage.getItem('List')

    if (localData !== null) {
        const storage = localStorage.getItem('List')
        const parse = JSON.parse(storage)
        parse.forEach(item => {
            const name = item.name
            const surname = item.surname
            const age = item.age
            DivCreate(name, surname, age)

        })
    }
});
