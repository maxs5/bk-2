document.addEventListener('click', event => {
  if (event.target.dataset.type === 'remove') {
    const id = event.target.dataset.id

    remove(id).then(() => {
      event.target.closest('li').remove()
    })
  }

  if (event.target.dataset.type === 'edit') {
    const button = event.target
    const id = button.dataset.id
    const noteElement = button.closest('li').querySelector('span')
    const currentTitle = noteElement.innerText
    const newTitle = prompt('Введите новое название', currentTitle)

    if (newTitle !== null) {
      const trimmedTitle = newTitle.trim()

      if (!trimmedTitle || trimmedTitle === currentTitle) {
        return
      }

      update({ id, title: trimmedTitle }).then(() => {
        noteElement.innerText = trimmedTitle
        button.dataset.title = trimmedTitle
      })
    }
  }
})

async function update(newNote) {
  await fetch(`/${newNote.id}`, {
    method: 'PUT',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(newNote)
  })
}

async function remove(id) {
  await fetch(`/${id}`, {method: 'DELETE'})
}
