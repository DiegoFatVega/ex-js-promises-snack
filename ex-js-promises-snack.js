/* Ottieni il titolo di un post con una Promise.

Crea una funzione getPostTitle(id) che accetta un id e restituisce una Promise che recupera il titolo di un post dal link https://dummyjson.com/posts/{id}
*/
const getPostTitle = id => {
    const prom = new Promise((res, rej) => {
        fetch(`https://dummyjson.com/post/${id}`)
            .then(res => res.json())
            .then(obj => res(obj))
            .catch(rej)
    });
    return prom;
}

getPostTitle(3)
    .then(obj => console.log(obj.title))
    .catch(error => console.error(error));


/*🎯 Bonus: Ottieni l'intero post con l'autore
Crea una funzione getPost(id) che recupera l'intero post. Concatena una seconda chiamata che aggiunge una proprietà user che contiene i dati dell'autore, recuperati 
dalla chiamata https://dummyjson.com/users/{post.userId}. */

/* const fetchRequest = fetch('https://dummyjson.com/post/1')

console.log(fetchRequest); 



 const getPost = id => {
    const newProm = new Promise((res, rej) => {
        fetch(`https://dummyjson.com/users/${id}.`)
            .then(fetch(`https://dummyjson.com/users/${post.userId}`))
            .then(res => res.json())
            .then(obj => res(obj))
            .catch(rej)
    })
    return newProm;
}

getPost(2)
    .then(obj => console.log(obj))
    .catch(error => console.error(error))

 */

/* Crea la funzione lanciaDado() che restituisce una Promise che, dopo 3 secondi, genera un numero casuale tra 1 e 6. Tuttavia, nel 20% dei casi, 
il dado si "incastra" e la Promise va in reject. */

function lanciaDado() {
    return prom = new Promise((res, rej) => {
        console.log(`Sto lanciando il dado...`);
        setTimeout(() => {
            const valore_dado = Math.floor(Math.random() * 6) + 1;
            const sfortuna = Math.random()

            if (sfortuna > 0.2) {
                res(console.log(`E' uscito il numero: ${valore_dado}`))
            } else rej(console.log(`Errore! Dado incastrato`))
        }, 3000)
    })
}

lanciaDado()
