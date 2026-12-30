// Cloudflare Worker + private D1. Only this origin handles passwords.
const site='https://genericwg.github.io'
const home=site+'/lunedex/LuneDex/'
const enc=new TextEncoder()
const hex=bytes=>Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('')
const random=()=>hex(crypto.getRandomValues(new Uint8Array(32)))
const digest=async s=>hex(await crypto.subtle.digest('SHA-256',enc.encode(s)))
const valid=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s)
const headers={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY'}
const apiHeaders={...headers,'Access-Control-Allow-Origin':site,'Access-Control-Allow-Headers':'Authorization, Content-Type','Access-Control-Allow-Methods':'GET, POST, PUT, OPTIONS'}
const json=(body,status=200)=>Response.json(body,{status,headers:apiHeaders})
const error=(message,status=400)=>json({error:message},status)
function page(){
const nonce=random()
return new Response(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>LuneDex · Sign in</title>
<style>body{font:16px/1.5 system-ui;color:#322957;display:grid;place-items:center;min-height:94vh;background:linear-gradient(140deg,#ece5ff,#fdefef)}main{background:white;border-radius:26px;box-shadow:0 15px 60px #533e8d1c;width:min(350px,80vw);padding:26px}h1{margin:0}span{color:#7656cf}input,button{font:inherit;box-sizing:border-box;width:100%;border-radius:14px;padding:12px;margin:6px 0 16px;border:1px solid #dcd4ef}button{background:#7354cf;color:white;font-weight:650;cursor:pointer}#toggle{background:#eee8ff;color:#6343b7;border:none;margin:0}small{color:#61597c}p{overflow-wrap:anywhere}a{color:#6942c2}</style>
<main><h1>☾ Lune<span>Dex</span></h1><h2 id="heading">Sign in</h2><form><label>Username<input name="user" autocomplete="username" pattern="[A-Za-z0-9_]{3,24}" title="3–24 letters, digits or underscores" required maxlength="24"></label><label>Password<input name="pass" type="password" autocomplete="current-password" required minlength="12" maxlength="256"></label><small id="tip">Use your LuneDex username and password.</small><button id="submit">Sign in</button></form><button id="toggle">Create a new account</button><p role="status"></p><a href="${home}">Return to LuneDex</a></main>
<script nonce="${nonce}">
const $=s=>document.querySelector(s),form=$('form'),statusText=$('p'),toggle=$('#toggle'),btn=$('#submit')
let create=false
toggle.onclick=()=>{create=!create;btn.textContent=$('h2').textContent=create?'Create account':'Sign in';toggle.textContent=create?'I have an account':'Create a new account';form.elements.pass.autocomplete=create?'new-password':'current-password';$('#tip').textContent=create?'Use 3–24 letters, digits or underscores and a unique password of at least 12 characters. Save it in your password manager. There is no email reset.':'Use your LuneDex username and password.';statusText.textContent=''}
if(location.search==='?register')toggle.click()
form.onsubmit=async e=>{
 e.preventDefault()
 btn.disabled=toggle.disabled=true;statusText.textContent='Connecting…'
 try{
 const username=form.elements.user.value.toLowerCase(),enc=new TextEncoder()
 const key=await crypto.subtle.importKey('raw',enc.encode(form.elements.pass.value),'PBKDF2',false,['deriveBits'])
 const bits=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode('LuneDex/v1/'+location.origin+'/'+username),iterations:600000},key,256)
 const proof=Array.from(new Uint8Array(bits),n=>n.toString(16).padStart(2,'0')).join('')
 const res=await fetch(create?'/register':'/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username,proof})})
 const data=await res.json();if(!res.ok)throw Error(data.error||'Try again later.')
 form.reset();form.hidden=toggle.hidden=true
 $('h2').textContent='Signed in'
 statusText.textContent='Return to LuneDex. If it has not connected, paste this one-time code into Profile within five minutes. Keep the code private.'
 const field=document.createElement('input');field.readOnly=true;field.value=data.code;field.onclick=()=>field.select();statusText.after(field)
 if(window.opener){window.opener.postMessage({lunedex:data.code},'${site}');window.addEventListener('message',e=>{if(e.origin==='${site}'&&e.source===window.opener&&e.data==='linked'){field.remove();statusText.textContent='Account connected.';window.close()}})}
 }catch(err){statusText.textContent=err.message}finally{btn.disabled=toggle.disabled=false}
}
</script></html>`,{headers:{...headers,'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"default-src 'none'; connect-src 'self'; style-src 'unsafe-inline'; script-src 'nonce-"+nonce+"'; form-action 'none'; frame-ancestors 'none'; base-uri 'none'"}})
}
let ready
async function init(db){
 await db.batch([
 'CREATE TABLE IF NOT EXISTS users (name TEXT PRIMARY KEY, salt TEXT NOT NULL, verifier TEXT NOT NULL, rev INTEGER NOT NULL DEFAULT 0, data TEXT)',
 'CREATE TABLE IF NOT EXISTS sessions (id TEXT PRIMARY KEY, name TEXT NOT NULL, expiry INTEGER NOT NULL, temporary INTEGER NOT NULL)',
 'CREATE INDEX IF NOT EXISTS expiry ON sessions(expiry)',
 'CREATE TABLE IF NOT EXISTS attempts (k TEXT PRIMARY KEY, until_ms INTEGER NOT NULL, n INTEGER NOT NULL)'
 ].map(q=>db.prepare(q)))
}
async function limits(db,key,now,max){
 const row=await db.prepare('INSERT INTO attempts VALUES(?,?,1) ON CONFLICT(k) DO UPDATE SET n=CASE WHEN until_ms<=? THEN 1 ELSE n+1 END, until_ms=CASE WHEN until_ms<=? THEN excluded.until_ms ELSE until_ms END RETURNING n').bind(key,now+600000,now,now).first()
 return row.n>max
}
async function handle(req,db){
 const url=new URL(req.url),path=url.pathname,method=req.method,origin=req.headers.get('Origin'),now=Date.now()
 if(path==='/'&&method==='GET')return page()
 if(origin!==site&&origin!==url.origin)return error('Forbidden',403)
 if(method==='OPTIONS')return new Response(null,{headers:apiHeaders})
 if(method!=='GET'&&req.headers.get('Content-Type')!=='application/json')return error('JSON required')
 if(Number(req.headers.get('Content-Length'))>(path==='/save'?1900000:1024))return error('Save is too large. Export a backup.',413)
 await (ready??=init(db).catch(err=>{ready=null;throw err}))
 if((path==='/register'||path==='/login')&&method==='POST'){
 if(origin!==url.origin)return error('Forbidden',403)
 const {username,proof}=await req.json()
 if(typeof username!=='string'||!/^[a-z0-9_]{3,24}$/.test(username)||!valid(proof))return error('Invalid sign-in details')
 const ip=await digest(req.headers.get('CF-Connecting-IP')||'local')
 if(await limits(db,'ip:'+ip,now,25)||await limits(db,'name:'+username,now,12))return error('Too many attempts. Wait ten minutes.',429)
 if(path==='/register'){
 const salt=random()
 const result=await db.prepare('INSERT OR IGNORE INTO users(name,salt,verifier) VALUES(?,?,?)').bind(username,salt,await digest(salt+proof)).run()
 if(!result.meta.changes)return error('Choose another username.',409)
 }else{
 const user=await db.prepare('SELECT salt,verifier FROM users WHERE name=?').bind(username).first()
 const check=await digest((user?.salt||random())+proof)
 if(!user||!crypto.subtle.timingSafeEqual(enc.encode(check),enc.encode(user.verifier)))return error('Incorrect username or password.',401)
 }
 const code=random()
 await db.batch([db.prepare('DELETE FROM sessions WHERE expiry<=?').bind(now),db.prepare('DELETE FROM attempts WHERE until_ms<=?').bind(now),db.prepare('INSERT INTO sessions VALUES(?,?,?,1)').bind(await digest(code),username,now+300000)])
 return json({code})
 }
 if(path==='/exchange'&&method==='POST'){
 const {code}=await req.json()
 if(!valid(code))return error('Invalid code')
 const result=await db.prepare('DELETE FROM sessions WHERE id=? AND temporary=1 AND expiry>? RETURNING name').bind(await digest(code),now).first()
 if(!result)return error('Code expired or already used. Sign in again.',401)
 const token=random()
 await db.prepare('INSERT INTO sessions VALUES(?,?,?,0)').bind(await digest(token),result.name,now+30*86400000).run()
 return json({token,user:result.name})
 }
 const token=(req.headers.get('Authorization')||'').replace(/^Bearer /,'')
 if(!valid(token))return error('Sign in again.',401)
 const id=await digest(token)
 const session=await db.prepare('SELECT name FROM sessions WHERE id=? AND temporary=0 AND expiry>?').bind(id,now).first()
 if(!session)return error('Sign in again.',401)
 if(path==='/logout'&&method==='POST'){
 await db.prepare('DELETE FROM sessions WHERE id=?').bind(id).run()
 return json({ok:true})
 }
 if(path==='/save'&&method==='GET'){
 const row=await db.prepare('SELECT rev,data FROM users WHERE name=?').bind(session.name).first()
 return json({rev:row.rev,data:row.data?JSON.parse(row.data):null})
 }
 if(path==='/save'&&method==='PUT'){
 const {rev,data}=await req.json()
 if(!Number.isSafeInteger(rev)||data?.v!==1||!['caught','wish','hunts'].every(k=>Array.isArray(data[k])))return error('Invalid save')
 const body=JSON.stringify(data)
 if(enc.encode(body).length>1850000)return error('Save too large for cloud sync. Export a backup.',413)
 const result=await db.prepare('UPDATE users SET data=?,rev=rev+1 WHERE name=? AND rev=?').bind(body,session.name,rev).run()
 return result.meta.changes?json({rev:rev+1}):error('Another device updated the save.',409)
 }
 return error('Unknown request',404)
}
export default {async fetch(request,env){try{return await handle(request,env.DB)}catch{return error('Account service unavailable. Try again later.',503)}}}
