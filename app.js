const $=s=>document.querySelector(s);
function draw(){
  const text=$("#text").value.trim(), size=Number($("#size").value);
  const canvas=$("#canvas"), ctx=canvas.getContext("2d");
  if(!text){$("#msg").textContent="Pehle link ya text likho.";return;}
  if(typeof qrcode==="undefined"){$("#msg").textContent="QR library load nahi hui — internet check karke refresh karo.";return;}
  let qr;
  try{ qr=qrcode(0,"M"); qr.addData(text); qr.make(); }
  catch(e){ $("#msg").textContent="Text bahut lamba hai, chhota link use karo."; return; }
  const count=qr.getModuleCount(), cell=size/count;
  canvas.width=size; canvas.height=size;
  ctx.fillStyle=$("#bg").value; ctx.fillRect(0,0,size,size);
  ctx.fillStyle=$("#color").value;
  for(let r=0;r<count;r++)for(let c=0;c<count;c++)
    if(qr.isDark(r,c))ctx.fillRect(Math.floor(c*cell),Math.floor(r*cell),Math.ceil(cell),Math.ceil(cell));
  $("#msg").textContent="QR ready hai — phone camera se scan karke check kar lo.";
}
$("#generate").addEventListener("click",draw);
["text","size","color","bg"].forEach(id=>$("#"+id).addEventListener("input",draw));
$("#download").addEventListener("click",()=>{
  const a=document.createElement("a");
  a.download="qr-code.png"; a.href=$("#canvas").toDataURL("image/png"); a.click();});
draw();
