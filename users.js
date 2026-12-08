export let users = [
    {
        id: 1,
        username: '',
        email: '',
        password: ''
    }

];

export function storeUsers() {
    localStorage.setItem('users', JSON.stringify(users));
}

export function loadUsers() {
    const storedUsers = localStorage.getItem('users');
    if (storedUsers !== null) {
        const parsedUsers = JSON.parse(storedUsers);
        if (!Array.isArray(parsedUsers)) {
            throw new TypeError('Stored users must be an array.');
        }
        users.splice(0, users.length, ...parsedUsers);
    }

    return users;
}