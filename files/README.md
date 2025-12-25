# Molitvoslov - Preghiere Ortodosse in Italiano

## Descrizione

Applicazione web progressiva (PWA) che contiene le preghiere del Molitvoslov ortodosso russo tradotte in italiano. L'applicazione è completamente installabile su dispositivi Android e funziona offline.

## Contenuti

L'applicazione include le seguenti categorie di preghiere:

### Preghiere del Mattino
- Invocazione Iniziale
- Preghiera alla Santissima Trinità
- Padre Nostro
- Tropari alla Santa Trinità
- Preghiera di San Basilio il Grande
- Salmo 50
- Simbolo della Fede (Credo)
- Preghiera alla Madre di Dio
- Preghiera all'Angelo Custode
- Preghiera per il Giorno

### Preghiere della Sera
- Preghiere Introduttive
- Salmo 50
- Salmo 142
- Preghiera della Sera
- Preghiera alla Tuttasanta Deipara
- Preghiera al Signore Gesù Cristo
- Ave Maria Ortodossa
- Preghiera Conclusiva

### Preghiere prima e dopo i Pasti
- Prima del Pranzo
- Dopo il Pranzo
- Prima della Cena
- Dopo la Cena

### Altre Preghiere
- Preghiera di Sant'Efrem il Siro (Quaresima)
- Dossologia
- Preghiera per gli Altri
- Magnifica la Madre di Dio

## Funzionalità

### 1. Ricerca
- Barra di ricerca per trovare rapidamente preghiere specifiche
- Ricerca per titolo o contenuto

### 2. Preferiti
- Possibilità di salvare le preghiere preferite
- Accesso rapido alle preghiere salvate tramite il pulsante stella (★)

### 3. Modalità Notturna
- Tema scuro per la lettura serale
- Attivabile tramite il pulsante luna (🌙)
- Impostazione salvata automaticamente

### 4. Funzionamento Offline
- Tutte le preghiere disponibili senza connessione internet
- Service Worker per caching automatico

### 5. Installazione
- Installabile come app nativa su Android
- Notifica automatica per l'installazione
- Icona sulla schermata home

## Installazione su Android

### Metodo 1: Tramite Browser Chrome
1. Apri l'applicazione nel browser Chrome
2. Tocca il menu (tre puntini) in alto a destra
3. Seleziona "Aggiungi a schermata Home" o "Installa app"
4. Conferma l'installazione
5. L'icona dell'app apparirà sulla schermata home

### Metodo 2: Tramite Notifica
1. Quando apri l'applicazione per la prima volta, apparirà una notifica in basso
2. Tocca il pulsante "Installa"
3. Conferma l'installazione

## Come Usare l'Applicazione

### Navigazione
1. **Categorie**: Tocca l'intestazione di una categoria per espanderla
2. **Preghiere**: Tocca il titolo di una preghiera per visualizzarne il testo completo
3. **Ricerca**: Usa la barra di ricerca in alto per trovare preghiere specifiche

### Gestione Preferiti
1. Tocca la stella (☆) accanto a una preghiera per aggiungerla ai preferiti
2. La stella diventerà piena (★) quando la preghiera è salvata
3. Tocca il pulsante ★ in alto per vedere tutte le preghiere salvate

### Modalità Notturna
1. Tocca il pulsante 🌙 in alto a destra
2. L'interfaccia passerà a un tema scuro
3. L'impostazione verrà salvata automaticamente

## Requisiti Tecnici

- **Browser**: Chrome, Firefox, Edge o altri browser moderni
- **Android**: Versione 5.0 o superiore
- **Spazio**: Circa 1 MB
- **Connessione**: Non richiesta dopo la prima installazione

## Deploy dell'Applicazione

Per distribuire l'applicazione su un server web:

1. Carica tutti i file su un server web con supporto HTTPS
2. Assicurati che il server serva il file manifest.json con il Content-Type corretto
3. L'applicazione sarà accessibile all'URL del server

### Server di Test Locale

Per testare in locale con Python 3:

```bash
python -m http.server 8000
```

Poi apri: `http://localhost:8000`

## Fonti

Le traduzioni delle preghiere provengono da fonti ecclesiastiche ortodosse ufficiali:
- Patriarcato di Mosca - Amministrazione delle Chiese d'Italia
- Edizioni Dehoniane Bologna (EDB)
- Chiesa di Santa Caterina Martire (Roma)
- Parrocchia ortodossa di Torino

## Crediti

Traduzioni a cura della Commissione per la traduzione dei testi liturgici del Patriarcato di Mosca in Italia, con particolare riferimento al lavoro del prof. Valerio Polidori e dell'igumeno Andrea Wade.

## Licenza

Questa applicazione è stata creata per uso devozionale personale. I testi liturgici sono di proprietà delle rispettive istituzioni ecclesiastiche ortodosse.

## Supporto

Per problemi tecnici o suggerimenti, questa applicazione è stata creata come strumento di supporto alla pratica di preghiera ortodossa.

---

**Versione**: 1.0  
**Data**: Dicembre 2025  
**Tipo**: Progressive Web App (PWA)