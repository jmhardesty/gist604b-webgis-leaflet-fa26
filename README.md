# GIST 604B – WebGIS & Full-Stack Orchestration
Interactive Leaflet web map of Portland, Oregon's river bridges and waterways, built with HTML, CSS, and JavaScript.

Link to map: https://jmhardesty.github.io/gist604b-webgis-leaflet-fa26/

## Data
All data is from OpenStreetMap (via Geofabrik), clipped to Portland in QGIS and exported as GeoJSON (WGS84, EPSG:4326).

## Repository Structure
    .
    ├── css
    │   └── style.css
    ├── data
    │   ├── portland_bridges.geojson
    │   ├── portland_bridges.qmd
    │   ├── portland_water.geojson
    │   ├── portland_water.qmd
    │   ├── portland_waterways.geojson
    │   └── portland_waterways.qmd
    ├── index.html
    ├── js
    │   └── map.js
    ├── package-lock.json
    ├── package.json
    └── README.md
