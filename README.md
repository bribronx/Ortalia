# Ortalia 

Applicazione web per monitorare il tuo orto: le tue piante, pianificare l'irrigazione e imparare a coltivare.
Gestisci le colture da piantare osservando i dettagli di ciascuna pianta: periodi, terreno, temperatura, luce, altezza ecc..
Progetto sviluppato per l'esame di Applicazioni Web, Mobile e Cloud (Informatica per la Comunicazione Digitale, UNICAM).


## Indice

- [Funzionalità](#funzionalità)
- [Tech Stack](#tech-stack)
- [Avvio rapido Docker](#avvio-rapido-docker)
- [Esecuzione locale per lo sviluppo](#esecuzione-locale-per-lo-sviluppo)
- [Variabili d'ambiente](#variabili-dambiente)



## Funzionalità

### Autenticazione Utente

- **Registrazione e Login**: registrazione con username, password e email (bcrypt)
- **Sessione JWT**: autenticazione tramite token JSON Web con scadenza configurabile
- **Cookie Secure**: gestione sicura del token tramite cookie HTTP-only
- **Profilo Utente**: modifica di nome utente, email e password

### Gestione Piante Personali

- **Dashboard "Le mie piante"**: visualizzazione completa delle piante coltivate dall'utente
- **Stato Irrigazione**: indicatori visivi su quali piante hanno bisogno d'acqua (basati su intervallo custom o default)
- **Registrazione Annaffiatura**: tracciamento dell'ultima data di irrigazione
- **Gestione Intervalli**: possibilità di definire intervalli personalizzati per ogni pianta

### Catalogo Botanico

- **20+ Specie Disponibili**: schede dettagliate con informazioni botaniche complete
- **Visualizzazione Dettagliata**: ogni scheda mostra la pianta e i relativi requisiti ambientali

### Integrazione Meteo

- **Previsioni Meteo**: integrazione con API meteo per ottenere previsioni basate su coordinate GPS o nome città
- **Cerca Città**: funzione per trovare le prime 5 città corrispondenti a un nome dato

## Tech Stack

- **Backend**: Spring Boot + Java 25 + PostgreSQL  
- **Frontend**: React + Vite + Bootstrap  
- **Containerizzazione**: Docker + Docker Compose + Ghcr
- **CI/CD**: Github Actions



## Avvio rapido Docker

**Prerequisiti**: Docker Desktop installato e avviato.

L'avvio tramite Docker è possibile in due modi:

- **Comando unico**
  ```bash
  docker run --rm -it -v "${PWD}:/work" -w /work alpine sh -c "apk add --no-cache curl nano && curl -fsSL https://raw.githubusercontent.com/bribronx/ortalia/main/docker-compose.yml -o docker-compose.yml && curl -fsSL https://raw.githubusercontent.com/bribronx/ortalia/main/.env.example -o .env && nano .env"; docker compose up -d
  ```


  Viene scaricato e poi eliminato un container leggero di alpine linux con `nano` che permette la modifica del `.env` con [Variabili d'ambiente](#variabili-dambiente) direttamente dalla shell,
  inserendo così le variabili d'ambiente per eseguire l'applicazione.
  Una volta modificato con `nano` premi `Ctrl+o` poi `Invio` e infine `Ctrl+x`

  L'applicazione sarà raggiungibile su `http://localhost`
  
- **Scaricando dalla repo**

  Scarica dalla repo il `docker-compose.yml`, nella stessa cartella crea un file `.env` con [Variabili d'ambiente](#variabili-dambiente)

  poi, nella stessa cartella, esegui il comando
  
  ```
  docker compose up -d
  ```

  In entrambi i casi puoi terminare i processi con `docker compose down` e riavviarli con `docker compose up -d`



## Esecuzione locale per lo sviluppo

**Prerequisiti**: Java 25 LTS, Node.js 22+, Git, Docker Desktop.

- Clonare la repo

  ```
  git clone https://github.com/bribronx/Ortalia.git
  cd ortalia
  ```
- Avviare il db Postgres
  ```
  docker compose -f 'docker-compose.dev.yml' up -d
  ```
- Nel backend creare il `.env`
- Avviare il backend
  Nella cartella del backend
  ```
  ./gradlew bootRun
  ```
- Avviare il frontend
  Nella cartella del frontend
  ```
  npm run dev
  ```

  L'applicazione sarà raggiungibile su `http://localhost:5173`



## Variabili d'ambiente
  Come riportato dal `.env.example` il file `.env` dovrà avere lo stesso schema e avere tutti i campi compilati, ecco un esempio:
  ```
  DB_USER=admin
  DB_PASSWORD=admin
  JWT_SECRET=la-tua-chiave-segreta-da-minimo-32-caratteri
  # true con HTTPS
  COOKIE_SECURE=false
  # in produzione inserire dominio
  SITE_ADDRESS=:80
  ```
 



