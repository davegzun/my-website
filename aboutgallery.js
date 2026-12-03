
var acc = document.getElementsByClassName("accordion");
var i;

for (i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function() {
    this.classList.toggle("active");
    var panel = this.nextElementSibling;
    if (panel.style.maxHeight) {
      panel.style.maxHeight = null;
    } else {
      panel.style.maxHeight = panel.scrollHeight + "px";
    }
  });
}

const stores = [
  { name: "Buddies Collectibles", address: "18527 S Western Ave Unit 15, Gardena, CA 90248",    lat: 33.8585, lng: -118.3087 },
  { name: "Collector Legion",     address: "4451 Redondo Beach Blvd, Lawndale, CA 90260",        lat: 33.8884, lng: -118.3520 },
  { name: "Turn 0 Games",         address: "3959 Wilshire Blvd Ste A-9, Los Angeles, CA 90010",  lat: 34.0619, lng: -118.3015 },
  { name: "JJ's Collectibles",    address: "11893 Valley View St, Garden Grove, CA 92845",       lat: 33.7878, lng: -117.9985 }
];

const map = L.map("map");

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);

const list = document.getElementById("store-list");
const markers = [];

stores.forEach((store, i) => {
  const marker = L.marker([store.lat, store.lng]).addTo(map);

  const directions = "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(store.name + " " + store.address);

  marker.bindPopup(
    "<strong>" + store.name + "</strong><br>" +
    store.address + "<br>" +
    '<a href="' + directions + '" target="_blank" rel="noopener">Get directions</a>'
  );
  markers.push(marker);

  const li = document.createElement("li");
  const btn = document.createElement("button");
  btn.type = "button";
  btn.innerHTML = "<strong>" + store.name + "</strong><span>" + store.address + "</span>";

  btn.addEventListener("click", () => {
    map.flyTo([store.lat, store.lng], 15);
    markers[i].openPopup();
  });

  li.appendChild(btn);
  list.appendChild(li);
});

map.fitBounds(L.featureGroup(markers).getBounds().pad(0.2));