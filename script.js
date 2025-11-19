const preguntas = [
    "¿Cuál fue el primer detalle mío que te gustó?",
    "Si me tuvieras que describir en 3 palabras, ¿ cuáles serían?",
    "¿Qué travesura te gustaría que hiciéramos juntos?",
    "¿Qué parte de nuestro día te gusta más?",
    "¿Qué piensas de mí cuando no estamos juntos?",
    "¿Cuál ha sido tu momento favorito conmigo?",
    "Si estuviéramos juntos ahorita… ¿qué te gustaría estar haciendo?",
    "¿Cuál es el recuerdo más bonito que tienes conmigo?",
    "¿Qué detalle mío te derrite más?",
    "¿Qué es lo que más te gustaría que pasara en nuestra próxima cita?"
];

function nuevaPregunta() {
    const random = Math.floor(Math.random() * preguntas.length);
    document.getElementById("pregunta").textContent = preguntas[random];
}