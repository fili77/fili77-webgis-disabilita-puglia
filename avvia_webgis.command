#!/bin/bash

# WebGIS Monitoraggio Disabilità Puglia
# Tesi Dottorato - Dott.ssa Francesca Panico

echo "============================================"
echo "  WebGIS Monitoraggio Disabilità Puglia"
echo "  Tesi Dottorato - Dott.ssa Francesca Panico"
echo "============================================"
echo ""

# Vai alla directory dello script
cd "$(dirname "$0")"

# Verifica se Python 3 è installato
if command -v python3 &> /dev/null; then
    PYTHON_CMD="python3"
elif command -v python &> /dev/null; then
    PYTHON_CMD="python"
else
    echo "[ERRORE] Python non trovato nel sistema."
    echo ""
    echo "Per utilizzare questo WebGIS è necessario Python."
    echo "Su macOS puoi installarlo con: brew install python3"
    echo "Oppure scaricalo da: https://www.python.org/downloads/"
    echo ""
    read -p "Premi INVIO per chiudere..."
    exit 1
fi

echo "[OK] Python trovato: $PYTHON_CMD"
echo ""
echo "Avvio del server web locale sulla porta 8080..."
echo ""
echo "------------------------------------------------"
echo "  La piattaforma sarà disponibile all'indirizzo:"
echo "  http://localhost:8080"
echo "------------------------------------------------"
echo ""
echo "Per chiudere il server, chiudi questa finestra"
echo "o premi CTRL+C"
echo ""

# Apri il browser dopo 2 secondi
(sleep 2 && open "http://localhost:8080") &

# Avvia il server Python
$PYTHON_CMD -m http.server 8080
