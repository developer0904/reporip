function fetchProfileData (username) {

    return fetch(`https://api.github.com/users/${username}`).then(res => res.json());
}

// fetchProfileData("developer0904").then((data) => {
//     console.log(data);
// })


// const fetch = async(username) =>{

//     return await fetch(`https://api.github.com/users/${username}/repos`).then(res => res.json());
// }

// fetch("developer0904").then((data) => {
//     console.log(data);
// })


// function fetchRepoData (username) {

//     return fetch(`https://api.github.com/users/${username}/repos`).then(res => res.json());


// }


// fetchRepoData("developer0904").then((data) => {
//     console.log(data);
// });


