// Free fake API endpoint for testing
const apiUrl = "https://typicode.com";

fetch(apiUrl)
    .then((response) => {
    if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return response.json(); 
    })
    .then((userData) => {
    console.log("User Name:", userData.name);
    console.log("User Email:", userData.email);
    })
    .catch((error) => {
    console.error("Failed to fetch user:", error.message);
});
