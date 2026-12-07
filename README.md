# EpiBooks

Esercizio progressivo EPICODE, settimana 9: un catalogo di libri fantasy in React, che cresce giorno per giorno.

## Cosa fa

- Navbar, benvenuto e footer.
- Griglia di 150 libri (copertina, titolo, prezzo), ordinabile per titolo o prezzo crescente/decrescente.
- Cliccando un libro, i suoi commenti compaiono nel pannello a destra, che resta in vista mentre si scorre: si leggono, si aggiungono e si eliminano sull'API EPICODE.

## Stack

React 19 · Vite · react-bootstrap · Oxlint

## Struttura

```
src/
├── App.jsx            la pagina
├── api.js             indirizzo dell'API dei commenti e token
├── components/        Nav, Welcome, Books, Comments, Footer
└── data/fantasy.json  i libri
```

## Avvio

Il token JWT della piattaforma EPICODE va in `.env` (escluso da git):

```
VITE_API_TOKEN=il-tuo-token
```

```bash
npm i
npm run dev      # sviluppo
npm run build    # versione da pubblicare, in dist/
npm run lint     # controllo del codice
```
