/* Ottieni il titolo di un post con una Promise.

Crea una funzione getPostTitle(id) che accetta un id e restituisce una Promise che recupera il titolo di un post dal link https://dummyjson.com/posts/{id}
🎯 Bonus: Ottieni l'intero post con l'autore
Crea una funzione getPost(id) che recupera l'intero post. Concatena una seconda chiamata che aggiunge una proprietà user che contiene i dati dell'autore, recuperati 
dalla chiamata https://dummyjson.com/users/{post.userId}. */


/* const fetchRequest = fetch('https://dummyjson.com/post/1')

console.log(fetchRequest); */


const getPostTitle = id => {
    const prom = new Promise((res, rej) => {
        fetch(`https://dummyjson.com/post/${id}`)
            .then(res => res.json())
            .then(obj => res(obj))
            .catch(rej)
    });
    return prom;
}

getPostTitle(2)
    .then(obj => console.log(obj.title))
    .catch(error => console.error(error));