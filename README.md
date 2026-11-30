# SoCal Atlas | Southern California 3D

A map project covering Los Angeles County and neighbouring Irvine in Orange County. Includes Downtown Los Angeles, Long Beach, Santa Monica, Irvine, and several additional points of interest.

## What works without an account

- Full-screen responsive MapLibre interactive map based on OpenFreeMap vector tiles.
- Real map streets, major labels, coastlines, and 3D extrusions where OpenMapTiles contains building footprints.
- Destination shortcuts for DTLA, Long Beach, Santa Monica, Irvine and an LA County overview.
- Zoom, rotate, 2D/3D camera and basic location search across featured locations.
- Optional, zoom-limited county building footprints: LA County GIS and Orange County GIS. The data requests depend on live public services; overlays fall back to OSM buildings when unavailable.

**Important:** Building coverage and heights vary. The county `HEIGHT` / `Height` attributes have not been independently verified for unit consistency, so the survey overlay **provisionally assumes feet** and converts to metres. Some data might be truncated at 1,000 records per request. The view is a prototype, not a validated building-height analysis tool.

## Photorealistic option

Choose **Photorealistic** and provide a Cesium ion token for which **Google Photorealistic 3D Tiles** access is enabled. CesiumJS streams photo-textured 3D imagery rather than making up detailed buildings. The tile provider, not this project, determines geographic coverage and imagery age.

- [Create an ion account / access tokens](https://ion.cesium.com/tokens)
- [Cesium's Google Photorealistic 3D Tiles guide](https://cesium.com/learn/cesiumjs-learn/cesiumjs-photorealistic-3d-tiles)
- [Cesium ion pricing and quotas](https://cesium.com/platform/cesium-ion/pricing/)

This is **optional**, and it may have usage quotas or charges depending on plan and use. No access token is bundled, hardcoded or committed. User-entered tokens are kept in memory for the browser session only. A token is still visible to the third-party Cesium ion service and browser developer tools; use a scoped and domain-restricted token. Do **not** paste an account password.

## Run locally

```sh
python -m http.server 8000
```

Open http://localhost:8000. A network connection is required for the maps and tile libraries.

## Host on Vercel

The existing Chidambaram-3D repository now hosts SoCal Atlas on main. Its former application is preserved in archive/chidambaram-v0.4. Existing Vercel Git integration can deploy main automatically. Use Other framework, no build command, root output.

No build tools, database, or environment variables are required for the default viewer. The advanced viewer requires the visitor's own Cesium ion access token. Set domain restrictions to include the deployment domain.

## Data provenance and limitations

- OpenFreeMap basemap and OpenMapTiles schema: https://openfreemap.org/quick_start/
- OpenStreetMap contributor attribution and ODbL terms: https://www.openstreetmap.org/copyright
- LA County building footprints: https://dpw.gis.lacounty.gov/dpw/rest/services/buildingfootprints/MapServer/0
- Orange County 2026 building footprints: https://ocgis.com/survey/rest/services/Basemaps/Orange_County_Basemap_2026/MapServer/26
- LA County source portal terms: https://egis-lacounty.hub.arcgis.com/pages/terms-of-use
- Orange County open data: https://data-ocpw.opendata.arcgis.com/
- Cesium ion and Google tiles are third-party sources with separate licensing/usage requirements.

**Coverage** means the camera can navigate the whole area, **not** that every structure has a complete 3D model. The free base map is generalized and the county GIS overlay is only requested around the current viewpoint when zoomed in. A truly photorealistic mode requires a valid Cesium ion token and photo tiles available at the chosen location. No real-time traffic or detailed interiors are included.

## Debugging

- If the map is white, check the browser console and network requests for MapLibre/OpenFreeMap access.
- If GIS data fails to load, toggle the county survey layer off to keep the free 3D buildings.
- If Google photoreal tiles fail, verify Cesium ion entitlements and quota, and check the console.
- On mobile, open the map panel using the menu icon. Chrome and Safari need WebGL.
## Vercel environment configuration
Set CESIUM_ION_TOKEN under Project Settings > Environment Variables, Production, then redeploy. The /api/cesium-config serverless function exposes this public browser token to CesiumJS and starts photorealistic mode automatically. Restrict the token to assets:read, Google Photorealistic 3D Tiles and the deployed website URL. Never use a private-scope token. The token is visible to visitors in browser network requests; the environment variable keeps it out of Git history, not out of browsers. Without a configured token the standard map and manual token dialog remain available.
