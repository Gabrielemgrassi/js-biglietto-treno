// 1. Chiediamo le informazioni all'utente
const kmDaPercorrere = parseInt(prompt("Quanti chilometri vuoi percorrere?"));
const etaPasseggero = parseInt(prompt("Quanti anni ha il passeggero?"));

// 2. Calcolo il prezzo base (0.21 € al km)
const prezzoAlKm = 0.21;
let prezzoFinale = kmDaPercorrere * prezzoAlKm;

console.log(`Prezzo base: ${prezzoFinale} € `);

// 3. Applichiamo gli sconti
if (etaPasseggero < 18) {
    // Sconto del 20% per i minorenni
    // Calcolo lo sconto e lo sottraiamo al prezzo base
    let sconto = (prezzoFinale * 20) / 100;
    prezzoFinale = prezzoFinale - sconto;
    console.log("Applicato sconto minorenni (20%)");
} else if (etaPasseggero >= 65) {
    // Sconto del 40% per gli over 65
    let sconto = (prezzoFinale * 40) / 100;
    prezzoFinale = prezzoFinale - sconto;
    console.log("Applicato sconto over 65 (40%)");
} else {
    console.log("Nessuno sconto applicato (Tariffa Standard)");
}

// 4. Formattiamo l'output "in forma umana" (massimo 2 decimali)
// .toFixed(2) trasforma il numero in una stringa mantenendo esattamente due cifre dopo la virgola
const prezzoFormattato = prezzoFinale.toFixed(2);

console.log(`Il prezzo totale del tuo biglietto è: € ${prezzoFormattato}`);
alert(`Il prezzo totale del tuo biglietto è: € ${prezzoFormattato}`);