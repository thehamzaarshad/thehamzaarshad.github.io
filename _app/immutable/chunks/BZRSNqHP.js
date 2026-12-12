function g(n,l,c,t,i=t,s=""){if(n.slice(l-t.length,l)===t&&n.slice(c,c+i.length)===i&&l>=t.length)return{text:n.slice(0,l-t.length)+n.slice(l,c)+n.slice(c+i.length),start:l-t.length,end:c-t.length};const e=n.slice(l,c)||s,a=l+t.length;return{text:n.slice(0,l)+t+e+i+n.slice(c),start:a,end:a+e.length}}function h(n,l,c){const t=n.slice(l,c)||"link text",i="https://",s=l+t.length+3;return{text:n.slice(0,l)+"["+t+"]("+i+")"+n.slice(c),start:s,end:s+i.length}}function u(n,l,c){const t=n.slice(l,c);if(!t.includes(`
`))return g(n,l,c,"`","`","code");const i=l>0&&n[l-1]!==`
`?`
`:"",s=c<n.length&&n[c]!==`
`?`
`:"",e=i+"```\n"+t.replace(/\n$/,"")+"\n```"+s;return{text:n.slice(0,l)+e+n.slice(c),start:l+i.length,end:l+e.length-s.length}}function p(n,l,c,t){const i=n.lastIndexOf(`
`,l-1)+1;let s=n.indexOf(`
`,c>l&&n[c-1]===`
`?c-1:c);s<0&&(s=n.length);const e=n.slice(i,s).split(`
`),a=e.every(o=>o.startsWith(t)),r=e.map(o=>a?o.slice(t.length):t+o).join(`
`);return{text:n.slice(0,i)+r+n.slice(s),start:i,end:i+r.length}}function d(n){return(String(n||"").match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu)||[]).length}const m=n=>Math.max(1,Math.ceil(n/200));function k(n){return String(n||"").normalize("NFKD").replace(new RegExp("\\p{M}+","gu"),"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,60).replace(/-+$/g,"")}export{u as a,d as b,m as c,h as m,p,k as s,g as w};
