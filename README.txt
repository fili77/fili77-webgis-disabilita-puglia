================================================================================
    WEBGIS DISABILITA PUGLIA - GUIDA INSTALLAZIONE
================================================================================

    Piattaforma di monitoraggio servizi per persone con disabilita
    Tesi di Dottorato XXXVIII Ciclo - Dott.ssa Francesca Panico
    Universita del Salento - Dipartimento di Scienze dell'Economia

================================================================================


WINDOWS
-------
1. Estrai la cartella dallo ZIP
2. Doppio click su "avvia_webgis.bat"
3. Si apre automaticamente il browser
4. Per chiudere: chiudi la finestra nera del terminale

   NOTA: Non serve installare nulla, Python e' gia incluso.


MAC
---
1. Estrai la cartella dallo ZIP
2. Doppio click su "avvia_webgis.command"
3. Se bloccato: Preferenze di Sistema > Sicurezza > Apri comunque
4. Si apre automaticamente il browser

   NOTA: Richiede Python 3 (di solito gia presente su Mac).
         Se manca: https://www.python.org/downloads/


ANDROID (Chrome)
----------------
Per installare la PWA sul telefono Android:

1. Avvia il WebGIS sul computer (vedi istruzioni Windows/Mac sopra)

2. Trova l'indirizzo IP del computer:
   - Windows: apri CMD e scrivi "ipconfig"
   - Mac: apri Terminale e scrivi "ifconfig"
   - Cerca "IPv4" o "inet", esempio: 192.168.1.100

3. Sul telefono Android, apri Chrome e vai a:
   http://INDIRIZZO_IP:8080
   (esempio: http://192.168.1.100:8080)

4. Attendi il caricamento completo della pagina

5. Tocca il menu (3 puntini in alto a destra)

6. Tocca "Aggiungi a schermata Home" o "Installa app"

7. L'icona apparira nella schermata Home

   NOTA: Telefono e computer devono essere sulla stessa rete WiFi.
         Dopo l'installazione, l'app funziona anche offline.


iPHONE (Safari)
---------------
Per installare la PWA su iPhone/iPad:

1. Avvia il WebGIS sul computer (vedi istruzioni Windows/Mac sopra)

2. Trova l'indirizzo IP del computer (vedi punto 2 Android)

3. Su iPhone, apri SAFARI (deve essere Safari, non Chrome) e vai a:
   http://INDIRIZZO_IP:8080

4. Attendi il caricamento completo della pagina

5. Tocca il pulsante "Condividi" (quadrato con freccia in su)

6. Scorri e tocca "Aggiungi a schermata Home"

7. Tocca "Aggiungi" in alto a destra

8. L'icona apparira nella schermata Home

   NOTA: Telefono e computer devono essere sulla stessa rete WiFi.
         Dopo l'installazione, l'app funziona anche offline.


================================================================================
FUNZIONAMENTO OFFLINE
================================================================================

Dopo l'installazione, la piattaforma funziona SENZA internet.

- FUNZIONA OFFLINE: Tutti i dati, grafici, tabelle, filtri
- RICHIEDE INTERNET: Solo lo sfondo della mappa (OpenStreetMap)

Senza internet vedrai i confini comunali e tutti i dati,
ma lo sfondo della mappa sara grigio.


================================================================================
RISOLUZIONE PROBLEMI
================================================================================

PROBLEMA: "La pagina non si carica"
> Verifica che la finestra del terminale sia aperta
> Prova http://localhost:8080 nel browser

PROBLEMA: "Non riesco ad accedere dal telefono"
> Verifica che telefono e computer siano sulla stessa rete WiFi
> Verifica l'indirizzo IP (ipconfig / ifconfig)
> Prova a disabilitare temporaneamente il firewall

PROBLEMA: "L'app non si installa su iPhone"
> Usa Safari (non Chrome o altri browser)
> Aspetta che la pagina sia completamente caricata

PROBLEMA: "Mappa senza sfondo (grigia)"
> Normale se sei offline - i dati funzionano comunque


================================================================================
CONTATTI
================================================================================

Per assistenza:
    Dott.ssa Francesca Panico
    Email: francesca.panico@unisalento.it
    Universita del Salento - Dipartimento di Scienze dell'Economia

================================================================================
(c) 2024 - Tutti i diritti riservati
================================================================================
