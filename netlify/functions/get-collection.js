const { getStore } = require('@netlify/blobs');
exports.handler = async (event) => {
  const h = { 'Content-Type':'application/json','Access-Control-Allow-Origin':'*' };
  const username = (event.queryStringParameters?.username||'').toLowerCase().trim();
  if(!username) return { statusCode:200, headers:h, body:'[]' };
  try {
    const store = getStore('ygo');
    const cards = await store.get(username,{type:'json'}) || [];
    return { statusCode:200, headers:h, body:JSON.stringify(cards) };
  } catch(e) { return { statusCode:200, headers:h, body:'[]' }; }
};