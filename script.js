function displayUsers(users){
    const userList = document.getElementById('user-list');
    userList.innerHTML = users.map(user => 
        `<li>${user.name} - ${user.email}</li>`
    ).join('');
}
    