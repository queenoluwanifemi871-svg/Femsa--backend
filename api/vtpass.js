export default async function handler(req,res){
 if(req.method!=='POST') return res.status(405).json({code:'405',response_description:'Method not allowed'});
 try{
  const r=await fetch('https://vtpass.com/api/pay',{
   method:'POST',
   headers:{'Content-Type':'application/json','api-key':process.env.VTPASS_API_KEY,'secret-key':process.env.VTPASS_SECRET_KEY,'public-key':process.env.VTPASS_PUBLIC_KEY},
   body:JSON.stringify(req.body)
  });
  const data=await r.json();
  return res.status(200).json(data);
 }catch(e){ return res.status(500).json({code:'500',response_description:'Server error'}); }
}
