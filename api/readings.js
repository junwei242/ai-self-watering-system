module.exports = async (req,res) => {
  res.setHeader('Cache-Control','no-store');
  const {SUPABASE_URL,SUPABASE_SECRET_KEY,DEVICE_TOKEN}=process.env;
  if(!SUPABASE_URL||!SUPABASE_SECRET_KEY||!DEVICE_TOKEN)return res.status(503).json({error:'Server not configured'});
  const headers={apikey:SUPABASE_SECRET_KEY,'Content-Type':'application/json'};
  const url=SUPABASE_URL.replace(/\/$/,'')+'/rest/v1/sensor_readings';
  try {
    if(req.method==='GET'){
      const r=await fetch(url+'?select=moisture,raw,created_at&plant_id=eq.mint-01&order=created_at.desc&limit=300',{headers});
      if(!r.ok)throw Error();return res.status(200).json((await r.json()).reverse());
    }
    if(req.method==='POST'){
      if(req.headers.authorization!=='Bearer '+DEVICE_TOKEN)return res.status(401).json({error:'Unauthorized'});
      const {moisture,raw}=typeof req.body==='string'?JSON.parse(req.body):req.body||{};
      if(!Number.isFinite(moisture)||moisture<0||moisture>100||!Number.isInteger(raw)||raw<0||raw>4095)return res.status(400).json({error:'Invalid reading'});
      const r=await fetch(url,{method:'POST',headers,body:JSON.stringify({plant_id:'mint-01',moisture,raw})});
      if(!r.ok)throw Error();return res.status(201).json({ok:true});
    }
    return res.status(405).end();
  }catch(e){return res.status(502).json({error:'Request failed'});}
};
