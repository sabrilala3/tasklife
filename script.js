
// HTML-Elemente auswählen

const taskInput = document.getElementById("taskInput");
const addTaskButton = document.getElementById("addTaskButton");
const taskList = document.getElementById("taskList");


// Funktion zum Hinzufügen einer Aufgabe

function addTask() {

    // Eingabe auslesen
    const taskText = taskInput.value.trim();

    // Prüfen, ob eine Eingabe vorhanden ist
    if (taskText === "") {
        alert("Bitte gib eine Aufgabe ein!");
        return;
    }

    // Neues Listenelement erstellen
    const listItem = document.createElement("li");

    // Aufgabentext einsetzen
    listItem.textContent = taskText;

    // Aufgabe zur Liste hinzufügen
    taskList.appendChild(listItem);

    // Eingabefeld leeren
    taskInput.value = "";

}


// Button mit Funktion verbinden

addTaskButton.addEventListener("click", addTask);
