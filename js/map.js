// Create the map, centered on Portland
const map = L.map('map').setView([45.52, -122.67], 12);

// Basemap
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Scale bar
L.control.scale({ imperial: true, metric: true }).addTo(map);

// Layer groups to organize the data
const waterGroup = L.layerGroup().addTo(map);
const waterwaysGroup = L.layerGroup().addTo(map);
const bridgesGroup = L.layerGroup().addTo(map);

// Load all three GeoJSON files
Promise.all([
  fetch('data/portland_water.geojson').then(r => r.json()),
  fetch('data/portland_waterways.geojson').then(r => r.json()),
  fetch('data/portland_bridges.geojson').then(r => r.json())
])
.then(([water, waterways, bridges]) => {

  // Polygons: water areas
  L.geoJSON(water, {
    style: {
      color: '#2b7bb9',
      weight: 1,
      fillColor: '#9ecae1',
      fillOpacity: 0.6
    }
  }).addTo(waterGroup);

  // Lines: rivers and creeks
  L.geoJSON(waterways, {
    style: {
      color: '#3182bd',
      weight: 2
    },
    onEachFeature: (feature, layer) => {
      if (feature.properties.name) {
        layer.bindPopup(feature.properties.name);
      }
    }
  }).addTo(waterwaysGroup);

  // Points: bridges, with popups
  L.geoJSON(bridges, {
    pointToLayer: (feature, latlng) => L.circleMarker(latlng, {
      radius: 7,
      fillColor: '#e6550d',
      color: '#ffffff',
      weight: 2,
      fillOpacity: 0.9
    }),
    onEachFeature: (feature, layer) => {
      layer.bindPopup(feature.properties.name);
    }
  }).addTo(bridgesGroup);

})
.catch(err => console.error('Error loading data:', err));

// Layer control so users can turn layers on and off
L.control.layers(null, {
  'Bridges': bridgesGroup,
  'Waterways': waterwaysGroup,
  'Water areas': waterGroup
}).addTo(map);