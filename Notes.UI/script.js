
const saveButton = document.getElementById('saveButton');
const titleInput = document.getElementById('title');
const descriptionInput  = document.getElementById('description');
const notesContainer = document.querySelector('.notes__container');
const btnDelete = document.getElementById('btnDelete');


function clearInputs(){
    titleInput.value = '';
    descriptionInput.value = '';
    btnDelete.classList.add('hidden');
    saveButton.dataset.id = '';
}

function displayNoteInForm(note){
    titleInput.value = note.title;
    descriptionInput.value = note.description;
    btnDelete.classList.remove('hidden');
    btnDelete.dataset.id = note.id;
    saveButton.dataset.id = note.id;
}

function getNoteById(id){
    fetch(`https://localhost:7239/api/notes/${id}`)
    .then( response => response.json())
    .then( data => {
        displayNoteInForm(data);
    });
}

function populateNotes(id){
     getNoteById(id);
}

function addNote(title, description){
    const body = {
        title: title,
        description: description,
        isVisible: true
    };

    fetch('https://localhost:7239/api/notes',{ 
        method: 'POST',
        body: JSON.stringify(body),
        headers: {
            'Content-Type': 'application/json'
        }
    })
    .then( response => response.json())
    .then( data => {
        clearInputs();
        getNotes();
    })
}


function displayNotes(notes) {
    notesContainer.innerHTML = '';
    notes.forEach(note => {
        const noteElement = document.createElement('div');
        noteElement.dataset.id = note.id;
        noteElement.classList.add('note');
        noteElement.innerHTML = `
        <h3>${note.title}</h3>
        <p>${note.description}</p>
        `;
        notesContainer.appendChild(noteElement);

        // add event listener for note click
        document.querySelectorAll('.note').forEach(n => {
            n.addEventListener('click', () => {
                populateNotes(n.dataset.id);
            });
        });

    });
}

function getNotes(){
    fetch('https://localhost:7239/api/notes')
    .then( response => response.json())
    .then( data => {
        displayNotes(data);
    });
}

function updateNote(id, title, description){
    const body = {
        id: id,
        title: title,
        description: description
    };

    fetch(`https://localhost:7239/api/notes/${id}`, {
        method: 'PUT',
        body: JSON.stringify(body),
        headers: {
            'Content-Type': 'application/json'
        }
    })
    .then(response => {
        if (response.ok) {
            clearInputs();
            getNotes();
        }
    });
}

saveButton.addEventListener('click', () => {
   const id = saveButton.dataset.id;
   if (id) {
       updateNote(id, titleInput.value, descriptionInput.value);
   } else {
       addNote(titleInput.value, descriptionInput.value);
   }
});

getNotes();

function deleteNote(id){
    fetch(`https://localhost:7239/api/notes/${id}`,{ 
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json'
        }
    })
    .then( response => {
        if (response.ok) {
            clearInputs();
            getNotes();
        }
    });
}

btnDelete.addEventListener('click', () => {
    const id = btnDelete.dataset.id;
    deleteNote(id);
});