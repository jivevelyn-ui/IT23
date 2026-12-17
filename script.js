// =====================================
// CONTACT PAGE MAP
// =====================================

const mapElement = document.getElementById("contact-map");

if (mapElement && typeof L !== "undefined") {

    const map = L.map("contact-map").setView(
        [8.3678, 124.8663],
        14
    );

    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            attribution: "&copy; OpenStreetMap contributors"
        }
    ).addTo(map);

    L.marker([8.3678, 124.8663])
        .addTo(map)
        .bindPopup(
            "<b>Manolo Fortich</b><br>Bukidnon, Philippines"
        )
        .openPopup();

}