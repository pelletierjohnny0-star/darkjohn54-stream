const { getStore } = require('@netlify/blobs');
exports.handler = async (event) => {
  const h = { 'Content-Type':'application/json','Access-Control-Allow-Origin':'*' };
  const username = (event.queryStringParameters?.username||'').toLowerCase().trim();
  const card = event.queryStringParameters?.card||'';
  if(!username||!card) return { statusCode:400, headers:h, body:'{"error":"missing"}' };
  try {
    const store = getStore('ygo');
    const cards = await store.get(username,{type:'json'}) || [];
    if(!cards.includes(card)) { cards.push(card); await store.setJSON(username,cards); }
    return { statusCode:200, headers:h, body:JSON.stringify({ok:true,total:cards.length}) };
  } catch(e) { return { statusCode:500, headers:h, body:JSON.stringify({error:e.message}) }; }
};