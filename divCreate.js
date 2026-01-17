const listDiv = document.getElementById('list')

export function DivCreate(name, surname, age) {

    // New Div
    const newDiv = document.createElement('div')

    newDiv.style.backgroundColor = 'black'
    newDiv.style.color = 'white'
    newDiv.style.margin = '15px'
    newDiv.style.padding = '10px'


    // Name Part

    const nameLabel = document.createElement('label')
    const nameInput = document.createElement('input')

    nameInput.readOnly = true
    nameInput.value = name
    nameInput.style.backgroundColor = 'grey'

    nameLabel.textContent = 'Ad: '
    nameLabel.appendChild(nameInput)

    // Surname Part

    const surnameLabel = document.createElement('label')
    const surnameInput = document.createElement('input')

    surnameInput.readOnly = true
    surnameInput.value = surname
    surnameInput.style.backgroundColor = 'grey'


    surnameLabel.textContent = 'Soyad: '
    surnameLabel.appendChild(surnameInput)

    // Age Part

    const ageLabel = document.createElement('label')
    const ageInput = document.createElement('input')

    ageInput.readOnly = true
    ageInput.type = 'number'
    ageInput.value = age
    ageInput.style.backgroundColor = 'grey'

    ageLabel.textContent = 'Yaş: '
    ageLabel.appendChild(ageInput)





    // Delete Button

    const deleteBtn = document.createElement('button')
    deleteBtn.textContent = 'Sil'

    deleteBtn.addEventListener('click', () => {
        const localData = JSON.parse(localStorage.getItem('List'))


        const newData = localData.filter(item => !(item.name === name && item.surname === surname && item.age === age))

        localStorage.setItem('List', JSON.stringify(newData))
        newDiv.remove()
    })


    // Edit Button

    const editBtn = document.createElement('button')
    editBtn.textContent = 'Düzenle'

    editBtn.addEventListener('click', () => {
        const pushButton = document.createElement('button')
        pushButton.textContent = 'Gönder'

        nameInput.style.backgroundColor = 'white'
        nameInput.readOnly = false

        surnameInput.style.backgroundColor = 'white'
        surnameInput.readOnly = false

        ageInput.style.backgroundColor = 'white'
        ageInput.readOnly = false

        newDiv.appendChild(pushButton)

        pushButton.addEventListener('click', () => {
            const newNameInputValue = nameInput.value
            const newSurnameInputValue = surnameInput.value
            const newAgeInputValue = ageInput.value

            const localData = JSON.parse(localStorage.getItem('List'))

            const indexNumber = localData.findIndex(item => item.name === name && item.surname === surname && item.age === age)
            localData[indexNumber] = {
                name: newNameInputValue,
                surname: newSurnameInputValue,
                age: newAgeInputValue
            }

            localStorage.setItem('List', JSON.stringify(localData))
            nameInput.style.backgroundColor = 'grey'
            nameInput.readOnly = true

            surnameInput.style.backgroundColor = 'grey'
            surnameInput.readOnly = true

            ageInput.style.backgroundColor = 'grey'
            ageInput.readOnly = true
            pushButton.remove()


        })
    })

    // Add section
    newDiv.appendChild(nameLabel)
    newDiv.appendChild(surnameLabel)
    newDiv.appendChild(ageLabel)
    newDiv.appendChild(deleteBtn)
    newDiv.appendChild(editBtn)
    listDiv.appendChild(newDiv)



}