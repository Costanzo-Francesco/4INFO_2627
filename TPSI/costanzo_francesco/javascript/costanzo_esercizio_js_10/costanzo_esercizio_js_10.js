const utente = {
    nome : "Andrea",
    cognome : "Gai",
    password : "passwordNascosta"
}

let dato

for (let i = 0; i < Object.keys(utente).length; i++){
    dato = Object.keys(utente)[i];
    console.log(`In utente c'è: ${dato} che ha valore di ${utente[dato]}`);
}