const o=(e,n)=>{const t=[];for(let l=0;l<e.length;l+=n)t.push(e.slice(l,l+n));return t},c=(e,n)=>e.length&&e.every(t=>n.has(t.id))?new Set:new Set(e.map(t=>t.id));export{o as c,c as t};
