// ==========================================
// SHARED WEBSITE JAVASCRIPT
// ==========================================

// Leaflet map is created only on the Contact page.
document.addEventListener("DOMContentLoaded", function () {
    const mapElement = document.getElementById("contact-map");

    if (!mapElement || typeof L === "undefined") {
        return;
    }

    // General Tankulan town-center view.
    const map = L.map("contact-map").setView([8.3678, 124.8663], 15);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);

    // Approximate demonstration points around Tankulan.
    // Verify each pin against the actual establishment before publishing.
    const locations = [
        {
            name: "Home Area (Approximate)",
            coordinates: [8.36972, 124.86500],
            description: "Approximate Tankulan area. This is not a private home address."
        },
        {
            name: "Northern Bukidnon State College",
            coordinates: [8.36071, 124.86942],
            description: "Northern Bukidnon State College."
        },
        {
            name: "Jollibee Manolo Fortich",
            coordinates: [8.36780, 124.86690],
            description: "Jollibee in the Tankulan area. Pin is approximate."
        },
        {
            name: "Our Lady of the Immaculate Conception Church",
            coordinates: [8.36790, 124.86600],
            description: "Church in the Tankulan area. Pin is approximate."
        },
        {
            name: "Manolo Fortich Municipal Police Station",
            coordinates: [8.36954, 124.86806],
            description: "Municipal police station. Pin is approximate."
        },
        {
            name: "Manolo Fortich Fire Station",
            coordinates: [8.36935, 124.86795],
            description: "Fire station. Pin is approximate."
        },
        {
            name: "Manolo Fortich Municipal Hall",
            coordinates: [8.37173, 124.85643],
            description: "Municipal government center. Verify exact pin."
        },
        {
            name: "Manolo Fortich Public Market",
            coordinates: [8.36571, 124.86500],
            description: "Public market. Pin is approximate."
        },
        {
            name: "Manolo Fortich Centennial Plaza",
            coordinates: [8.36626, 124.86625],
            description: "Centennial Plaza. Pin is approximate."
        },
        {
            name: "Manolo Fortich Central Station",
            coordinates: [8.36628, 124.86506],
            description: "Transport terminal area. Pin is approximate."
        }
    ];

    locations.forEach(function (place) {
        L.marker(place.coordinates)
            .addTo(map)
            .bindPopup(
                '<div class="map-popup">' +
                '<h3>' + place.name + '</h3>' +
                '<p>' + place.description + '</p>' +
                '</div>'
            );
    });

    // Fit all ten markers into the visible map.
    const markerBounds = L.latLngBounds(
        locations.map(function (place) {
            return place.coordinates;
        })
    );

    map.fitBounds(markerBounds, { padding: [25, 25] });

    // Correct Leaflet sizing after layout is ready.
    window.setTimeout(function () {
        map.invalidateSize();
    }, 250);
});
