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


## Heritage scene v0.2 (experimental)

The earlier small stylized temple placeholder has been replaced with a more detailed procedural Three.js scene around the Nataraja Temple coordinate. It now includes:

- A much larger walled compound and four distinct gopuram gateways.
- Seven tiered decorative superstructures with recessed niche reliefs.
- Open colonnaded mandapams, multiple stone shrines and a golden-roofed central pavilion.
- A stepped, stylized water tank referencing the Sivaganga tank.
- Stone courtyard paths, trees, warm stone materials and directional lighting.
- Efficient GPU instancing for decorative gateways and hall columns.

**Important accuracy disclaimer:** This is a visual heritage study. The compound size, orientations, hall placement, sculptural forms, roof detailing and landscape are approximate and should not be treated as measured or historically authoritative. The landmark can overlap OpenStreetMap buildings and should not be used for site navigation. Accurate photogrammetry, textures and sculpture models require external source data, permissions and a much larger modelling effort.

### See the new model

After Vercel deploys the latest main commit, hard refresh the site, select **Nataraja Temple · 3D** and turn on **Heritage landmark model**. Rotate and zoom; toggle the model off to inspect the underlying map. On a phone, use the same destination button.

### Remaining work

Complete taluk boundaries and villages need authoritative validation. Most town buildings are still tile-derived extrusions with estimated heights. Terrain, detailed photogrammetry, roads, trees and architecture across the rest of the taluk remain future work.

## Temple reference-based refinement (v0.3)

The heritage layer now differentiates the four gateways with slightly different material and proportional treatments, adds recessed sculptural niches and ornamental pilasters, and refines the tank steps and stone lamp posts. The broad north-side composition places an illustrative Sivaganga tank between a western Devi shrine pavilion and an eastern Raj Sabha hall, matching the **relative** arrangement described in temple architectural plans.

**Not a measured reconstruction:** The gopuram sculpture and colours, courtyard dimensions, individual shrine coordinates, and decorative finishes remain artist-generated approximations. The water tank and surrounding structures may not match their exact survey coordinates. No photogrammetry or official measured plan has been integrated. For better fidelity, replace the procedural meshes with properly licensed, reference-photographed or surveyed glTF models.

## Source-backed material pass (v0.4)

This version includes an optional photographic 2.5D face on the **east** gopuram. The photo is [East Gopuram, Nataraja Temple, Chidambaram](https://commons.wikimedia.org/wiki/File:Chidambaram_Nataraja_temple_East_Gopuram.JPG), photographed by **BishkekRocks**, 24 August 2008, under **CC BY-SA 3.0**. The facade is canvas-cropped and alpha-masked at runtime, and might not load if the Wikimedia image server or cross-origin access is unavailable. The original work and licence remain available by link in the app. The procedural gateway remains visible if the photograph fails.

Stone, sandstone and terracotta now use deterministic procedural surface-grain maps, which need no remote downloads. These provide visual texture, **not** historically surveyed surface detail.

### What has not been achieved

- No official survey geometry or photogrammetry scan has been acquired.
- This app does **not** have an authentic, fully textured 3D model of Nataraja Temple.
- The east facade is an image plane, not a geometry reconstruction. Viewing it from the side or back does not reveal real architectural depth.
- Building coordinates, landmarks and roof shapes still require measured or licensed source assets.
- Live Vercel browser/WebGL performance has not been verified in this update.

To produce an accurate digital twin rather than a plausible visualization, use calibrated photographs from many angles, survey/control points, and specialist 3D reconstruction tools. Avoid treating aesthetic improvement as a fidelity guarantee.
