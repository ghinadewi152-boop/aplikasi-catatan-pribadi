// Ambil data dari LocalStorage
let notes = JSON.parse(localStorage.getItem("notes")) || [];

let editId = null;

// Elemen DOM
const titleInput = document.getElementById("title");
const contentInput = document.getElementById("content");
const saveBtn = document.getElementById("saveBtn");
const notesList = document.getElementById("notesList");

// Render tampilan catatan
function renderNotes() {
    notesList.innerHTML = "";

    if (notes.length === 0) {
        notesList.innerHTML = "<p>Belum ada catatan.</p>";
        return;
    }

    notes.forEach((note, index) => {
        const div = document.createElement("div");
        div.className = "note";

        div.innerHTML = `
            <div class="note-title">${note.title}</div>
            <div class="note-content">${note.content}</div>
            <div class="actions">
                <button onclick="editNote(${index})">Edit</button>
                <button onclick="deleteNote(${index})" style="background:red">Hapus</button>
            </div>
        `;

        notesList.appendChild(div);
    });
}

// Tambah atau Update Catatan
saveBtn.addEventListener("click", () => {
    const title = titleInput.value.trim();
    const content = contentInput.value.trim();

    if (!title || !content) {
        alert("Judul dan isi catatan wajib diisi!");
        return;
    }

    const newNote = { title, content };

    // Jika sedang edit
    if (editId !== null) {
        notes[editId] = newNote;
        editId = null;
        saveBtn.textContent = "Simpan Catatan";
    } else {
        notes.push(newNote);
    }

    // Simpan ke LocalStorage
    localStorage.setItem("notes", JSON.stringify(notes));

    titleInput.value = "";
    contentInput.value = "";

    renderNotes();
});

// Edit catatan
function editNote(index) {
    const note = notes[index];

    titleInput.value = note.title;
    contentInput.value = note.content;

    editId = index;
    saveBtn.textContent = "Update Catatan";
}

// Hapus catatan
function deleteNote(index) {
    if (confirm("Yakin ingin menghapus catatan ini?")) {
        notes.splice(index, 1);

        localStorage.setItem("notes", JSON.stringify(notes));
        renderNotes();
    }
}

// Jalankan pertama kali
renderNotes();
