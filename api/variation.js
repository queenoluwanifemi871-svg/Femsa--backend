export default async function handler(req,res){
 const id=req.query.serviceID;
 const r=await fetch("https://vtpass.com/api/service-variations?serviceID="+id,{
  headers:{"api-key":process.env.VTPASS_API_KEY,"secret-key":process.env.VTPASS_SECRET_KEY}
 });
 res.status(200).json(await r.json());
}
