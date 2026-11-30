# Chidambaram 3D

Interactive map prototype for Chidambaram Taluk, Tamil Nadu, India.

## Live preview

After deployment, open the Vercel URL in a mobile or desktop browser. No login is needed for public access.

## Features

- Interactive pan, zoom, rotate and tilt with MapLibre GL JS.
- An OpenStreetMap base map with mapped roads and waterways.
- Attempts to find the Chidambaram Taluk administrative boundary and settlement points in OpenStreetMap.
- Search mapped settlements after they load.
- Local extruded 3D buildings and mapped trees on demand at zoom level 14 or higher.
- Day/night brightness and selectable 2D/3D views.

## Run locally

Open a terminal at the repository root:

```sh
python -m http.server 8000
```

Visit http://localhost:8000.

## Deploy to Vercel

Import this GitHub repository in Vercel, select **Other** as the framework, leave the build command blank and use the repository root as the output directory. Deploy the `main` branch once the change is merged.

## Limitations

This is a geographic prototype, **not** a verified complete or photorealistic digital twin of Chidambaram Taluk. The administrative boundary is discovered from OSM relations and must be checked against official records; the boundary may fail to load. Building footprints and village locations depend on OSM coverage. Missing heights are estimated. Satellite photogrammetry, terrain elevation, realistic temples and traffic simulations are not included.

Data is loaded live from third-party services. Public OpenStreetMap raster tiles and the Overpass API are rate-limited and **not appropriate for large-scale production traffic or bulk retrieval**. For wider use, host properly licensed map tiles and preprocess geospatial extracts. Maintain OpenStreetMap attribution and comply with ODbL and service policies.
