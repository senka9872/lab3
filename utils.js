export function filterUsersByCity(users, city) {
    return users.filter(user =>
        user.address.city.toLowerCase() === city.toLowerCase()
    );
}

export function sortUsersByName(users) {
    return [...users].sort((a, b) =>
        a.name.localeCompare(b.name)
    );
}
