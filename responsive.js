const menuButton = document.querySelector('.menuToggle');
const sidebar = document.querySelector('.sidebar');

menuButton.addEventListener('click', () => {

    sidebar.classList.toggle('menu-open');

    if (sidebar.classList.contains('menu-open')) {
        menuButton.textContent = '✕';
        menuButton.setAttribute('aria-label', 'Close menu');
        document.body.style.overflow = 'hidden';
    } else {
        menuButton.textContent = '☰';
        menuButton.setAttribute('aria-label', 'Open menu');
        document.body.style.overflow = '';
    }

});




const copyBtn = document.getElementById("copyBtn");
const password = document.getElementById("password");

copyBtn.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(password.textContent);

        copyBtn.textContent = "COPIED!";

        setTimeout(() => {
            copyBtn.textContent = "COPY";
        }, 2000);

    } catch (error) {
        console.error("Error al copiar la contraseña:", error);
        copyBtn.textContent = "ERROR";
    }
});



const calendarBtn = document.getElementById("calendarBtn");

calendarBtn.addEventListener("click", () => {

    // Datos de la reserva
    const eventTitle = "Stay at Le Soleil · Guest";

    const startDate = "20260425T150000";
    const endDate = "20260429T110000";

    // Creamos el contenido del archivo de calendario
    const calendarEvent = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Maison Soleil//Hotel Booking//EN",
        "BEGIN:VEVENT",
        "SUMMARY:" + eventTitle,
        "DTSTART:" + startDate,
        "DTEND:" + endDate,
        "DESCRIPTION:Hotel stay at Le Soleil Guest",
        "LOCATION:Le Soleil",
        "END:VEVENT",
        "END:VCALENDAR"
    ].join("\r\n");

    // Convertimos el texto en un archivo
    const blob = new Blob(
        [calendarEvent],
        { type: "text/calendar;charset=utf-8" }
    );

    // Creamos una dirección temporal para descargarlo
    const url = URL.createObjectURL(blob);

    // Creamos un enlace de descarga
    const downloadLink = document.createElement("a");

    downloadLink.href = url;
    downloadLink.download = "maison-soleil-booking.ics";

    // Simulamos un clic para descargar el archivo
    downloadLink.click();

    // Liberamos la dirección temporal
    URL.revokeObjectURL(url);
});

