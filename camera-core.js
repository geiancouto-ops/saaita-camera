/* Pure framing and channel validation functions; no network or storage. */
(function(root){'use strict';
function validOrigin(s){if(['https://geiancouto-ops.github.io','https://saaita.seducitarema.net'].includes(s))return true;try{const u=new URL(s);return u.protocol==='https:'&&u.origin===s&&/^n-[a-z0-9-]+-script\.googleusercontent\.com$/.test(u.hostname)}catch{return false}}
function channel(hash){const p=new URLSearchParams(hash.replace(/^#/,'')),nonce=p.get('channel')||'',origin=p.get('origin')||'';return /^[0-9a-f]{32}$/.test(nonce)&&validOrigin(origin)?{nonce,origin}:null}
function validMessage(event,other,c,kind){const d=event.data;return !!(other&&c&&event.source===other&&event.origin===c.origin&&d&&d.protocol==='SAAITA_CAM_V1'&&d.channel===c.nonce&&d.type===kind)}
function geometry(f,w,h){if(!Array.isArray(f)||f.length!==4||!w||!h)return false;const xs=f.map(p=>Number(p.x)),ys=f.map(p=>Number(p.y));if([...xs,...ys].some(v=>!Number.isFinite(v)))return false;let minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);return minX>w*.018&&minY>h*.018&&maxX<w*.982&&maxY<h*.982&&(maxX-minX)>w*.40&&(maxY-minY)>h*.46}
function stable(a,b,w,h){if(!a||a.length!==4||!b||b.length!==4)return false;const limit=Math.max(8,Math.min(w,h)*.025);return a.every((p,i)=>Math.hypot(p.x-b[i].x,p.y-b[i].y)<=limit)}
function light(g){if(!g||!g.length)return false;let sum=0,n=0;for(let i=0;i<g.length;i+=Math.max(1,Math.floor(g.length/5000))){sum+=g[i];n++}return sum/n>=75}
const api={validOrigin,channel,validMessage,geometry,stable,light};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SaaCam=api;
})(typeof self!=='undefined'?self:this);
