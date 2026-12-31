# Global Atlas

Explore the world in an interactive 3D map, from city skylines and famous landmarks to national parks and scenic routes.

**[Launch Global Atlas](https://aerialview.vercel.app/)**

## Features

- Streamed photorealistic 3D terrain and architecture through CesiumJS and Google Photorealistic 3D Tiles.
- Standard map fallback using MapLibre GL JS and OpenFreeMap.
- Curated destinations across the United States, Europe, Canada, Asia, Oceania and selected other regions.
- Interactive camera controls, destination search and voice navigation where supported by the browser. On touch screens, one finger only drags/pans. Two fingers pinch to zoom, twist to rotate, diagonal-drag to pan without changing pitch, and tilt requires a mostly vertical two-finger drag starting near the centre. Desktop: left-drag pans, right-drag rotates/tilts, wheel zooms.
- Adaptive graphics settings: Auto, Performance, Balanced, HD and Ultra HD.
- Progressive tile refinement and rendering diagnostics for frame rate, tile loading and tile memory.
- Independent landmark, freeway and street label controls. Street names are off by default to reduce processing.
- Day, simulated 3D night and stargazing modes.
- NYC helicopter tour with an official Alicia Keys music-video embed and pinch/scroll binocular zoom over Manhattan.
- Fresh-landmark overrides for places newer than the photorealistic capture, starting with a procedurally rebuilt Las Vegas Sphere with animated LED shows and clipping of the outdated tile geometry underneath.
- Live sky and weather from Open-Meteo: destination local time, sun/moon position, cloud cover (no fog/haze overlay).
- Fresh buildings (OSM 2026) layer using Cesium OSM Buildings: on by default worldwide, near-opaque newer footprints in muted building tones over photorealistic tiles, distance-limited; toggle off in Settings for photo tiles only.
- Living-city layer with OSM streetlights and Bellagio fountain particles.
- Roosevelt Island Tramway reconstruction with twin cables, towers, stations, two moving red cabins, and an 82-second Manhattan-to-Roosevelt Island guided tour.

## Technology and data

| Component | Technology |
| --- | --- |
| Photorealistic rendering | CesiumJS, Cesium ion, Google Photorealistic 3D Tiles |
| Standard map | MapLibre GL JS, OpenFreeMap |
| US aerial imagery | USGS / USDA National Map |
| Road and place data | OpenStreetMap and associated services |
| Frontend | HTML, CSS, JavaScript |
| Hosting | Vercel |

## Rendering architecture

The adaptive rendering controller uses device capability signals, measured frame times and tile loading pressure to adjust resolution and geometry detail. During navigation, it temporarily relaxes tile detail, culls requests that are likely to leave the viewport and pauses flight-destination preloading; when the camera stops, it restores the selected quality and progressively refines visible tiles. Manual graphics settings remain available.

Open Settings > Rendering diagnostics to inspect the current rendering state. Tile memory is an estimate of tile resource usage, not total GPU memory.

## Run locally

1. Clone the repository:
   ```bash
   git clone https://github.com/PrithvirajuVenkataraman/Chidambaram-3D.git
   cd Chidambaram-3D
   ```
2. Serve the frontend with a local HTTP server:
   ```bash
   python -m http.server 8000
   ```
3. Open http://localhost:8000 in a WebGL-capable browser.

The static server does not execute Vercel API functions. For the full deployment configuration, use Vercel and set `CESIUM_ION_TOKEN` to a restricted public browser token. Do not commit credentials. Cesium ion asset 3812 is optional for NASA satellite night imagery.

## Repository structure

```text
index.html   Application interface
style.css    Layout and responsive styles
app.js       Map rendering, navigation and application logic
api/         Serverless API functions
README.md    Project documentation
```

## Coverage and limitations

- Destination presets are navigation coordinates, not guarantees of complete photorealistic coverage.
- Architecture and imagery capture dates vary by location. Recent construction may not appear, and bridges or other complex structures may contain source-mesh artifacts.
- Rendering adjustments cannot restore geometry absent from the source data.
- Performance depends on the device, browser, network and external tile services. Cross-device performance benchmarks are not yet verified.
- The 3D night shader is simulated, not actual nighttime photography.
- Third-party services have their own terms, attribution requirements and usage limits. Free access is not a guarantee of unlimited usage.

See [Google 3D coverage](https://developers.google.com/maps/documentation/javascript/3d/coverage) for provider coverage information.

## Acknowledgements

Cesium, Google Maps Platform, MapLibre, OpenFreeMap, OpenStreetMap contributors, USGS, USDA and NASA. Third-party data and assets remain subject to their respective licenses and attribution requirements.

## Author

[Prithviraju Venkataraman](https://github.com/PrithvirajuVenkataraman)

## Edge NYC walking experience

Open **Destinations → USA → East Coast / New York → Edge NYC experience**, or search for "Edge NYC". Photorealistic 3D must already be available through the existing Cesium ion configuration; there is no new API, key or paid service. The camera starts at approximately 335 m above street level, with a 2.05 m standing eye-height offset. The continuous analog joystick uses a small dead zone and eased acceleration and stopping; look input is coalesced into the camera frame. Use the on-screen joystick or WASD / arrow keys to walk, and drag the map to look in any direction. Walking stays inside the deck. On supported phones, Motion view requests orientation permission; it is optional. Reset returns to the starting point and Exit (or Escape) returns to your previous map view.

Local lighting follows an approximate solar calculation for New York. Day, Sunset, and Night are manual previews. Daylight preserves the original provider photography; twilight uses gradual solar-elevation exposure and warmth, with progressive window illumination. The Cesium shader uses stable, varied facade cells, warm and cool window colors, distance-aware subpixel blending, restrained haze, and a soft highlight roll-off rather than uniform bright grids. Sky atmosphere shifts are restored on exit. Street lighting uses public OpenStreetMap lamp locations and approximate road spacing, capped at 120 candidates; it samples only loaded surfaces while stationary, discards invalid or elevated samples, and never forces extra tile loads. Missing street data leaves the facade shader active. Lights are illustrative, not live or independently photographed nighttime textures. The existing global day-only and stargazing controls are unchanged.

The approximate triangular walking boundary is invisible. All synthetic deck floor, glass and railing geometry has been removed to keep the mapped skyline unobstructed. The camera initially uses the estimated ellipsoid height, and can make a small eased correction based on already-loaded surface geometry at rest. It never forces a most-detailed tile request during entry. Coarse skyline coverage takes priority before fine detail, and slow walking does not cancel in-flight requests. It is **not** a surveyed replica or a live digital twin. Nearby buildings can block some directions from a real observation deck, and imagery coverage, capture date, and rendering quality depend on the tile provider and device.

Reference: [Edge NYC visit information](https://www.edgenyc.com/visit/) (height and outdoor features), [OpenStreetMap viewpoint](https://www.openstreetmap.org/node/9765434817) (approximate location), [Cesium custom shader guide](https://github.com/CesiumGS/cesium/blob/main/Documentation/CustomShaderGuide/README.md).

## Browser verification

The required browser suite runs all five browser/device profiles, including actual WebGL shader compilation and the pinned Cesium camera on an offline ellipsoid. It does not require a Cesium token just to test camera interaction. Each profile also runs a 15-second sustained-session regression. A separate **Atlas 60-minute soak** workflow runs all five full-hour sustained sessions in parallel. The extended session can also be started locally with `ATLAS_SOAK=1 npm run test:browser -- tests/browser/soak.spec.js`. The real-provider drag path is retained: set `ATLAS_URL=https://aerialview.vercel.app` to run it against production. Offline camera and shader tests are not proof of a successful live provider connection.
