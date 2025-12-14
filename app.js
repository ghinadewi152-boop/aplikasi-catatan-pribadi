// Mengambil data dari localStorage
function getNotes() {
    return JSON.parse(localStorage.getItem("notes")) || [];
}

// Menyimpan catatan ke localStorage
function saveToLocalStorage(notes) {
    localStorage.setItem("notes", JSON.stringify(notes));
}

// Menyimpan atau mengupdate catatan
function saveNote() {
    const id = document.getElementById("noteId").value;
    const title = document.getElementById("title").value;
    const content = document.getElementById("content").value;

    if (title === "" || content === "") {
        alert("Judul dan isi catatan tidak boleh kosong!");
        return;
    }

    let notes = getNotes();

    if (id) {
        // Update catatan
        const index = notes.findIndex(note => note.id == id);
        notes[index].title = title;
        notes[index].content = content;
    } else {
        // Tambah catatan baru
        const newNote = {
            id: Date.now(),
            title: title,
            content: content
        };
        notes.push(newNote);
    }

    saveToLocalStorage(notes);
    loadNotes();
    clearForm();
}

// Menampilkan catatan di halaman
function loadNotes() {
    const notes = getNotes();
    const notesList = document.getElementById("notesList");

    notesList.innerHTML = "";

    notes.forEach(note => {
        const div = document.createElement("div");
        div.className = "note";

        div.innerHTML = `
            <div class="note-title">${note.title}</div>
            <p>${note.content}</p>

            <div class="actions">
                <button onclick="editNote(${note.id})">Edit</button>
                <button onclick="deleteNote(${note.id})" style="background:#dc2626">Hapus</button>
            </div>
        `;

        notesList.appendChild(div);
    });
}

// Menghapus catatan
function deleteNote(id) {
    let notes = getNotes();
    notes = notes.filter(note => note.id !== id);
    saveToLocalStorage(notes);
    loadNotes();
}

// Mengisi form saat edit
function editNote(id) {
    const notes = getNotes();
    const note = notes.find(n => n.id === id);

    document.getElementById("noteId").value = note.id;
    document.getElementById("title").value = note.title;
    document.getElementById("content").value = note.content;
}

// Membersihkan form setelah simpan
function clearForm() {
    document.getElementById("noteId").value = "";
    document.getElementById("title").value = "";
    document.getElementById("content").value = "";
}

// Load data pertama kali
loadNotes();