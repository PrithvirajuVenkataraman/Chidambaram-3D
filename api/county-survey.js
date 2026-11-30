const LA='https://dpw.gis.lacounty.gov/dpw/rest/services/buildingfootprints/MapServer/0/query';
const OC='https://www.ocgis.com/arcpub/rest/services/Map_Layers/Building_Footprints/FeatureServer/0/query';
const OC2='https://ocgis.com/survey/rest/services/Basemaps/Orange_County_Basemap_2026/MapServer/26/query';
module.exports=async function(req,res){
 if(req.method!=='GET')return res.status(405).json({error:'GET required'});
 const raw=req.query.bbox;const b=typeof raw==='string'?raw.split(',').map(Number):[];
 if(b.length!==4||b.some(n=>!Number.isFinite(n))||b[0]>=b[2]||b[1]>=b[3]||b[2]-b[0]>.009||b[3]-b[1]>.009||b[0]< -119.2||b[2]> -117.4||b[1]<33.25||b[3]>34.95)return res.status(400).json({error:'Invalid local survey bounds'});
 const q=new URLSearchParams({f:'geojson',where:'1=1',geometry:b.join(','),geometryType:'esriGeometryEnvelope',inSR:'4326',outSR:'4326',spatialRel:'esriSpatialRelIntersects',outFields:'OBJECTID',returnGeometry:'true',resultRecordCount:'1000'});
 const sources=[['LA County',LA],['Orange County',OC]];
 async function get(name,url){const r=await fetch(url+'?'+q,{signal:AbortSignal.timeout(7500)});if(!r.ok)throw Error('HTTP '+r.status);const j=await r.json();if(j.error||!Array.isArray(j.features))throw Error('Invalid GIS response');return {name,features:j.features.filter(f=>['Polygon','MultiPolygon'].includes(f.geometry?.type)),truncated:!!j.exceededTransferLimit||j.features.length>=1000};}
 const result=await Promise.allSettled(sources.map(async ([name,url])=>{try{return await get(name,url)}catch(e){if(name==='Orange County')return get(name,OC2);throw e}}));
 const ok=result.filter(x=>x.status==='fulfilled').map(x=>x.value);
 if(!ok.length||(!ok.some(x=>x.features.length)&&ok.length<2))return res.status(502).json({error:'County GIS did not return usable data'});
 const nonempty=ok.filter(x=>x.features.length);res.setHeader('Cache-Control','public, s-maxage=60, stale-while-revalidate=120');return res.status(200).json({type:'FeatureCollection',features:nonempty.flatMap(x=>x.features),source:(nonempty.length?nonempty:ok).map(x=>x.name).join(' + '),truncated:ok.some(x=>x.truncated)||ok.length<2});
};
