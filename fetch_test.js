function loadFetch(){
    fetch('https://jsonplaceholder.typicode.com/users')
    .then(response=>{
        if(!response.ok){
            throw new Error("Failed to Fetch User"); 
        }
        return response.json();
    })
    .then(users =>
        displayUsers(users))
    .catch(err=>{
        console.error(err);
        alert("Error loading users with Fetch");
    })
}