const API_URL = "http://localhost:6868/api/tutorials";

function show(data) {
    document.getElementById("output").textContent =
        JSON.stringify(data, null, 2);
}

function clearOutput() {
    document.getElementById("output").textContent = "";
}

// GET ALL
function getAll() {
    axios.get(API_URL)
        .then(res => show(res.data))
        .catch(err => show(err));
}

// GET BY ID
function getById() {
    let id = document.getElementById("getId").value;
    axios.get(${API_URL}/)
        .then(res => show(res.data))
        .catch(err => show(err));
}

// FIND BY TITLE
function findByTitle() {
    let title = document.getElementById("getTitle").value;
    axios.get(${API_URL}?title=)
        .then(res => show(res.data))
        .catch(err => show(err));
}

// CREATE
function createTutorial() {
    const data = {
        title: document.getElementById("postTitle").value,
        description: document.getElementById("postDescription").value,
        published: false
    };

    axios.post(API_URL, data)
        .then(res => show(res.data))
        .catch(err => show(err));
}

// UPDATE
function updateTutorial() {
    let id = document.getElementById("putId").value;

    const data = {
        title: document.getElementById("putTitle").value,
        description: document.getElementById("putDescription").value,
        published: document.getElementById("putPublished").checked
    };

    axios.put(${API_URL}/, data)
        .then(res => show(res.data))
        .catch(err => show(err));
}

// DELETE BY ID
function deleteById() {
    let id = document.getElementById("deleteId").value;

    axios.delete(${API_URL}/)
        .then(res => show(res.data))
        .catch(err => show(err));
}

// DELETE ALL
function deleteAll() {
    axios.delete(API_URL)
        .then(res => show(res.data))
        .catch(err => show(err));
}
