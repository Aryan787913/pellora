
function makePellora(topic,text){
 const sentences=(text||"").split(/[.!?]+/).map(s=>s.trim()).filter(s=>s.length>25);
 const words={}; (text||"").toLowerCase().replace(/[^a-z\s]/g," ").split(/\s+/).forEach(w=>{if(w.length>3 && !['that','with','from','this','when','happens'].includes(w))words[w]=(words[w]||0)+1});
 const keywords=Object.entries(words).sort((a,b)=>b[1]-a[1]).slice(0,6).map(x=>x[0]);
 const questions=sentences.slice(0,4).map((s,i)=>({q:`In your own words: ${s.charAt(0).toLowerCase()+s.slice(1)} - why does this matter?`,type:["Recall","Explain","Apply","Check misconception"][i%4]}));
 if(keywords.length) questions.push({q:`Define and give one everyday example of: ${keywords.slice(0,3).join(", ")}.`,type:"Vocabulary"});
 return {topic:topic||"Untitled lesson",keywords,questions,readingMinutes:Math.max(1,Math.round((text||"").split(/\s+/).filter(Boolean).length/150))};
}
if(typeof module!=="undefined") module.exports={makePellora};
