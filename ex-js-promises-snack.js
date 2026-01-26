/* Ottieni il titolo di un post con una Promise.

Crea una funzione getPostTitle(id) che accetta un id e restituisce una Promise che recupera il titolo di un post dal link https://dummyjson.com/posts/{id}
*/
const getPostTitle = id => {
    const prom = new Promise((res, rej) => {
        fetch(`https://dummyjson.com/post/${id}`)
            .then(res => res.json()) //ritorns una promise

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

//CORREZIONE BONUS🎯 

function getPost(id) {
    return newProm = new Promise((res, rej) => {
        fetch(`https://dummyjson.com/users/${id}.`)
            .then(res => res.json())
            .then(post => {
                fetch(`https://dummyjson.com/users/${post.userId}`)
                    .then(res => res.json())
                    .then(user => {
                        const result = {
                            ...post,
                            user
                        }
                        res(result)
                    })
            })
            .catch(rej)
    })

}

getPost(2)
    .then(post => console.log(`Post completo:`, post))
    .catch(error => console.error(error))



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


//CORREZIONE BONUS 🎯

const creaLanciaDado = () => {
    let ultimoLancio = null;
    return function () {
        return prom = new Promise((resolve, reject) => {
            console.log(`Sto lanciando il dado...`);
            setTimeout(() => {
                if (Math.random() < 0.2) {
                    ultimoLancio = null;
                    reject(`il dado si è incastrato! Riprova`)
                } else {
                    const risultato = Math.floor(Math.random() * 6) + 1;
                    if (risultato === ultimoLancio) {
                        console.log(`Incredibile`)
                    }
                    ultimoLancio
                    resolve(risultato)
                }
            }, 3000)
        })
    }
}

const lanciaDadoConMemoria = creaLanciaDado();

lanciaDadoConMemoria()
    .then(risultato => console.log(`Il dado ha lanciato:`, risultato))
    .catch(err => console.error(err))
