const V='13.3.0',B=`https://www.gstatic.com/firebasejs/${V}/`;
const {firebaseConfig}=await import('./config.js');
const $=id=>document.getElementById(id);
const login=$('login'),err=$('lErr');
if(!firebaseConfig.apiKey||firebaseConfig.apiKey==='COLE_AQUI'){
  login.classList.add('show');
  $('lForm').innerHTML='<h2>Configuração pendente</h2><p>Falta colar a configuração do Firebase no arquivo config.js.</p>';
  window.__setDb(null);
  throw new Error('config ausente');
}
const [{initializeApp},A,F]=await Promise.all([import(B+'firebase-app.js'),import(B+'firebase-auth.js'),import(B+'firebase-firestore.js')]);
const app=initializeApp(firebaseConfig);
const auth=A.getAuth(app);
let fs;
try{fs=F.initializeFirestore(app,{localCache:F.persistentLocalCache({tabManager:F.persistentMultipleTabManager()})})}catch(e){fs=F.getFirestore(app)}

const MSG={'auth/invalid-credential':'E-mail ou senha incorretos.','auth/wrong-password':'E-mail ou senha incorretos.','auth/user-not-found':'Conta não encontrada. Use "Criar conta" no primeiro acesso.','auth/email-already-in-use':'Este e-mail já tem conta. Use "Entrar".','auth/weak-password':'A senha precisa ter pelo menos 6 caracteres.','auth/invalid-email':'E-mail inválido.','auth/too-many-requests':'Muitas tentativas. Aguarde alguns minutos.','auth/network-request-failed':'Sem conexão com a internet.'};
const show=e=>{err.textContent=MSG[e.code]||('Erro: '+(e.code||e.message))};
const cred=()=>[$('lEmail').value.trim(),$('lSenha').value];
$('lForm').addEventListener('submit',async e=>{e.preventDefault();err.textContent='';try{await A.signInWithEmailAndPassword(auth,...cred())}catch(x){show(x)}});
$('lCriar').addEventListener('click',async()=>{err.textContent='';const[m,p]=cred();if(!m||p.length<6){err.textContent='Preencha e-mail e uma senha de 6 caracteres ou mais.';return}try{await A.createUserWithEmailAndPassword(auth,m,p)}catch(x){show(x)}});
$('lReset').addEventListener('click',async()=>{const m=$('lEmail').value.trim();if(!m){err.textContent='Digite seu e-mail acima.';return}try{await A.sendPasswordResetEmail(auth,m);err.textContent='Enviamos um link para redefinir a senha.'}catch(x){show(x)}});
$('sair').addEventListener('click',async()=>{await A.signOut(auth);location.reload()});

function shim(uid){
  const base='users/'+uid+'/';
  const wrapErr=f=>e=>f&&f({code:e.code==='resource-exhausted'?'quota_exceeded':e.code,message:e.message});
  return{
    collection:n=>({onSnapshot:(cb,er)=>F.onSnapshot(F.collection(fs,base+n),s=>cb({docs:s.docs.map(d=>({id:d.id,data:()=>d.data()})),size:s.size,metadata:s.metadata}),wrapErr(er))}),
    doc:p=>{const r=F.doc(fs,base+p);return{set:d=>F.setDoc(r,d),update:d=>F.updateDoc(r,d),delete:()=>F.deleteDoc(r)}}
  };
}
let started=false;
A.onAuthStateChanged(auth,u=>{
  if(!u){login.classList.add('show');if(started)location.reload();return}
  login.classList.remove('show');
  if(started)return;started=true;
  const uid=u.uid;
  window.importSeed=async seed=>{
    let n=0;
    const all=[];for(const col of ['obrigacoes','empresas','tarefas'])for(const[id,data]of Object.entries(seed[col]||{}))all.push([col,id,data]);
    for(let i=0;i<all.length;i+=400){const b=F.writeBatch(fs);all.slice(i,i+400).forEach(([c,id,d])=>{b.set(F.doc(fs,`users/${uid}/${c}/${id}`),d);n++});await b.commit()}
    return n;
  };
  window.__setDb(shim(uid));
});
