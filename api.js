export async function fetchUsers() {
    try {
        const response = await fetch(
            'https://jsonplaceholder.typicode.com/users'
        );

        if (!response.ok) {
            throw new Error(`Помилка HTTP: ${response.status}`);
        }

        const users = await response.json();

        return users;
    } catch (error) {
        console.error('Помилка отримання користувачів:', error);
        throw error;
    }
}
