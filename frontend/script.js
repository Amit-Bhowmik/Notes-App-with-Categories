const API_URL = '/api/notes';

const noteForm = document.getElementById('noteForm');
const noteId = document.getElementById('noteId');
const titleInput = document.getElementById('title');
const categoryInput = document.getElementById('category');
const contentInput = document.getElementById('content');
const submitBtn = document.getElementById('submitBtn');
const cancelEditBtn = document.getElementById('cancelEditBtn');
const formTitle = document.getElementById('formTitle');
const notesContainer = document.getElementById('notesContainer');
const filterCategory = document.getElementById('filterCategory');
const connectionStatus = document.getElementById('connectionStatus');
const noteTemplate = document.getElementById('noteTemplate');

let notes = [];

async function checkDatabase() {
  try {
    const res = await fetch('/api/health');
    const data = await res.json();
    connectionStatus.textContent = data.db ? 'Database connected' : 'Database not available';
  } catch (error) {
    connectionStatus.textContent = 'Unable to reach server';
  }
}

async function fetchNotes() {
  const res = await fetch(API_URL);
  notes = await res.json();
  renderNotes();
}

function renderNotes() {
  const selectedCategory = filterCategory.value;
  const filteredNotes = selectedCategory === 'All'
    ? notes
    : notes.filter(note => note.category === selectedCategory);

  notesContainer.innerHTML = '';

  if (filteredNotes.length === 0) {
    notesContainer.innerHTML = '<div class="empty">No notes found for this category.</div>';
    return;
  }

  filteredNotes.forEach(note => {
    const card = noteTemplate.content.cloneNode(true);

    card.querySelector('.badge').textContent = note.category;
    card.querySelector('.note-title').textContent = note.title;
    card.querySelector('.note-content').textContent = note.content;

    const createdAt = new Date(note.created_at).toLocaleString();
    const updatedAt = new Date(note.updated_at).toLocaleString();

    card.querySelector('.created-at').textContent = `Created: ${createdAt}`;
    card.querySelector('.updated-at').textContent = `Updated: ${updatedAt}`;

    card.querySelector('.edit-btn').addEventListener('click', () => startEdit(note));
    card.querySelector('.delete-btn').addEventListener('click', () => deleteNote(note.id));

    notesContainer.appendChild(card);
  });
}

function resetForm() {
  noteId.value = '';
  noteForm.reset();
  formTitle.textContent = 'Add New Note';
  submitBtn.textContent = 'Save Note';
  cancelEditBtn.hidden = true;
}

function startEdit(note) {
  noteId.value = note.id;
  titleInput.value = note.title;
  categoryInput.value = note.category;
  contentInput.value = note.content;
  formTitle.textContent = 'Edit Note';
  submitBtn.textContent = 'Update Note';
  cancelEditBtn.hidden = false;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function saveNote(event) {
  event.preventDefault();

  const payload = {
    title: titleInput.value.trim(),
    category: categoryInput.value,
    content: contentInput.value.trim(),
  };

  const id = noteId.value;

  const options = {
    method: id ? 'PUT' : 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  };

  const url = id ? `${API_URL}/${id}` : API_URL;
  const res = await fetch(url, options);

  if (!res.ok) {
    const err = await res.json();
    alert(err.message || 'Something went wrong');
    return;
  }

  resetForm();
  await fetchNotes();
}

async function deleteNote(id) {
  const confirmed = confirm('Delete this note?');
  if (!confirmed) return;

  const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  if (!res.ok) {
    const err = await res.json();
    alert(err.message || 'Could not delete note');
    return;
  }

  await fetchNotes();
}

noteForm.addEventListener('submit', saveNote);
filterCategory.addEventListener('change', renderNotes);
cancelEditBtn.addEventListener('click', resetForm);

checkDatabase();
fetchNotes();
