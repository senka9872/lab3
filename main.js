
import { fetchUsers } from './api.js';
import { filterUsersByCity, sortUsersByName } from './utils.js';

const usersList = document.getElementById('users-list');
const status = document.getElementById('status');

async function displayUsers() {
    try {
        status.textContent = 'Завантаження користувачів...';

        const users = await fetchUsers();

        console.log('Усі користувачі:', users);

        const filteredUsers = filterUsersByCity(users, 'Gwenborough');

        const sortedUsers = sortUsersByName(filteredUsers);

        console.log('Відфільтровані користувачі:', sortedUsers);

        usersList.innerHTML = '';

        sortedUsers.forEach(user => {
            const userElement = document.createElement('div');

            userElement.innerHTML = `
                <h3>${user.name}</h3>
                <p>Ім'я користувача: ${user.username}</p>
                <p>Email: ${user.email}</p>
                <p>Місто: ${user.address.city}</p>
            `;

            usersList.appendChild(userElement);
        });

        status.textContent = `Знайдено користувачів: ${sortedUsers.length}`;

    } catch (error) {
        status.textContent = 'Не вдалося завантажити користувачів.';
        console.error(error);
    }
}

displayUsers();
