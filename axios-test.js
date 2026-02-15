function loadAxios(){
    axios.get('https://jsonplaceholder.typicode.com/users')
    .then(response=>{
        displayUsers(response.data);
    })
    .catch(err=>{
        console.error(err);
        alert("Error loading users with Axios");
    })
}