async function getUserData() {
    const apiUrl = "https://typicode.com";

    try {
    const response = await fetch(apiUrl);
    if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
    }
        const userData = await response.json();
        console.log("User Name:", userData.name);
        console.log("User Email:", userData.email);
    } catch (error) {
        console.error("Failed to fetch user:", error.message);
    }
}
getUserData();


async function doeverything(params){
    let posts=await fetch('https://jsonplaceholder.typicode.com/posts')
    let details=await posts.json
}
