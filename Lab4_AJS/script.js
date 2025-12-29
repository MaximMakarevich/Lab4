const BASE_URL = 'https://jsonplaceholder.typicode.com';

function request(method, url, callback) {
    const xhr = new XMLHttpRequest();
    xhr.open(method, url);
    xhr.onload = () => {
        if (xhr.status === 200) {
            callback(null, JSON.parse(xhr.response));
        } else {
            callback(new Error(xhr.statusText), null);
        }
    };
    xhr.onerror = () => callback(new Error('Network Error'), null);
    xhr.send();
}

function getPostsCallback() {
    request('GET', `${BASE_URL}/posts`, (err, data) => {
        if (err) return console.error(err);
        const sorted = data.sort((a, b) => b.title.length - a.title.length);
        console.log('Callback Posts:', sorted);
    });
}

function getCommentsCallback() {
    request('GET', `${BASE_URL}/comments`, (err, data) => {
        if (err) return console.error(err);
        const sorted = data.sort((a, b) => a.name.localeCompare(b.name));
        console.log('Callback Comments:', sorted);
    });
}

function getUsersPromise() {
    fetch(`${BASE_URL}/users`)
        .then(response => response.json())
        .then(users => {
            const result = users.map(user => ({
                id: user.id,
                name: user.name,
                username: user.username,
                email: user.email,
                phone: user.phone
            }));
            console.log('Promise Users:', result);
        })
        .catch(err => console.error(err));
}

function getTodosPromise() {
    fetch(`${BASE_URL}/todos`)
        .then(response => response.json())
        .then(todos => {
            const result = todos.filter(todo => !todo.completed);
            console.log('Promise Todos:', result);
        })
        .catch(err => console.error(err));
}

async function getPostsAsync() {
    try {
        const response = await fetch(`${BASE_URL}/posts`);
        const data = await response.json();
        const sorted = data.sort((a, b) => b.title.length - a.title.length);
        console.log('Async Posts:', sorted);
    } catch (err) {
        console.error(err);
    }
}

async function getCommentsAsync() {
    try {
        const response = await fetch(`${BASE_URL}/comments`);
        const data = await response.json();
        const sorted = data.sort((a, b) => a.name.localeCompare(b.name));
        console.log('Async Comments:', sorted);
    } catch (err) {
        console.error(err);
    }
}

async function getUsersAsync() {
    try {
        const response = await fetch(`${BASE_URL}/users`);
        const users = await response.json();
        const result = users.map(user => ({
            id: user.id,
            name: user.name,
            username: user.username,
            email: user.email,
            phone: user.phone
        }));
        console.log('Async Users:', result);
    } catch (err) {
        console.error(err);
    }
}

async function getTodosAsync() {
    try {
        const response = await fetch(`${BASE_URL}/todos`);
        const todos = await response.json();
        const result = todos.filter(todo => !todo.completed);
        console.log('Async Todos:', result);
    } catch (err) {
        console.error(err);
    }
}

getPostsCallback();
getCommentsCallback();
getUsersPromise();
getTodosPromise();
getPostsAsync();
getCommentsAsync();
getUsersAsync();
getTodosAsync();