const s=(t,e=0)=>new Date(t+e*36e5).toISOString().slice(0,10),c=(t,e)=>/^\d{4}-\d{2}-\d{2}$/.test(t||"")&&t>e;export{c as i,s as l};
