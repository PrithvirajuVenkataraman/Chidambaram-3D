// This endpoint deliberately exposes ONLY a restricted public Cesium browser token.
// Never place an account secret or private-scope token in this environment variable.
module.exports = function handler(req,res) {
  res.setHeader('Cache-Control','no-store');
  res.setHeader('Content-Type','application/json; charset=utf-8');
  if(req.method!=='GET'){res.setHeader('Allow','GET');return res.status(405).json({error:'Method not allowed'});}
  const token=(process.env.CESIUM_ION_TOKEN||'').trim();
  return res.status(200).json({token});
};
