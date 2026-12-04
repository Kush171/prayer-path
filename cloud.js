// Public client configuration; no privileged credentials.
const API='https://bepiawtbhzpmdslboduo.supabase.co', PUB='sb_publishable_0AsMQcXajeMypn9C7jfkgQ_tB4jBB_o';
const SESSION='pp-cloud-session'; let session=null, busy=false; try{session=JSON.parse(localStorage.getItem(SESSION))}catch{}
const guestKey='prayer-path-v1'; const accountKey=()=>session?'pp-account-'+session.user.id:guestKey;
function storeSession(s){const previous=session?.user?.id;if(previous&&previous!==s?.user?.id){try{localStorage.removeItem(friendFeedCacheKey(previous))}catch{}}session=s;if(s)localStorage.setItem(SESSION,JSON.stringify(s));else {localStorage.removeItem(SESSION);document.getElementById('pushInvite')?.remove()}}
async function request(path,method='GET',body,token,prefer){const r=await fetch(API+path,{method,headers:{apikey:PUB,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{}),...(path.startsWith('/rest/')?{Prefer:prefer||'return=minimal'}:{})},...(body===undefined?{}:{body:JSON.stringify(body)})});let t=await r.text(),j;try{j=JSON.parse(t)}catch{j=t}if(!r.ok){let code=j?.error_code||j?.code,known={invalid_credentials:'Неверная почта или пароль. Проверьте написание адреса и раскладку клавиатуры.',email_not_confirmed:'Почта ещё не подтверждена. Откройте письмо или запросите его повторно.',over_email_send_rate_limit:'Письма временно отправляются слишком часто. Повторите позже.',email_address_invalid:'Проверьте адрес электронной почты.',user_already_exists:'Аккаунт уже существует. Войдите или восстановите пароль.'};throw Error(known[code]||j?.msg||j?.message||j?.error_description||j?.error||`HTTP ${r.status}`)}return j}
let refreshing=null;
async function token(){
 if(!session)throw Error('Войдите в аккаунт');
 if(session.expires_at>Date.now()/1000+60)return session.access_token;
 if(refreshing)return refreshing;
 const current=session;
 refreshing=(async()=>{
  try{
   let s=await request('/auth/v1/token?grant_type=refresh_token','POST',{refresh_token:current.refresh_token});
   if(session!==current)throw Error('Сеанс изменился, повторите действие');
   storeSession({...current,...s,user:s.user||current.user,expires_at:Date.now()/1000+s.expires_in});
   return s.access_token;
  }catch(e){
   if(session===current&&/invalid refresh token|refresh token not found|refresh_token_not_found/i.test(e.message)){
    storeSession(null);loadAccount();throw Error('Сеанс завершён. Войдите заново — ваши записи сохранены.');
   }
   throw e;
  }
 })();
 try{return await refreshing}finally{refreshing=null}
}
function accept(s){storeSession({...s,expires_at:Date.now()/1000+s.expires_in});loadAccount()}
function loadAccount(){try{data=JSON.parse(localStorage.getItem(accountKey()))||fresh()}catch{data=fresh()}go('profile');scheduleSync();showPushInvitation();if(session&&navigator.onLine)readProfile().catch(e=>syncStatus('Профиль: '+e.message))}
function fresh(){return {items:[],cats:['Мой духовный рост','Прославление Бога','Семья','Близкие и друзья','Здоровье','Учёба и работа','Церковь','Миссионерское служение','Другие нужды'],dark:true,lightPalette:'mint',darkPalette:'forest',fontSize:16}}
async function action(fn,inline){if(busy)return;if(inline)inline.textContent='';busy=true;try{await fn()}catch(e){const message=appErrorMessage(e);if(inline?.isConnected)inline.textContent=message;else appNotice(message,true)}finally{busy=false}}
function redirect(){return window.PrayerPathAndroid?'prayerpath://auth':location.origin+location.pathname}
let profileEditing=false;
async function googleLogin(){
 if(!navigator.onLine)throw Error('Для входа через Google требуется интернет');
 if(window.PrayerPathAndroid){
  if(!window.PrayerPathAndroid.signInGoogle)throw Error('Обновите приложение для входа через Google.');
  const hex=bytes=>Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
  const nonce=hex(crypto.getRandomValues(new Uint8Array(32)));
  const hash=hex(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(nonce))));
  const result=await new Promise((resolve,reject)=>{
   const finish=(status,idToken)=>{clearTimeout(timer);delete window.ppNativeGoogleResult;resolve({status,idToken})};
   const timer=setTimeout(()=>finish('unavailable',''),180000);
   window.ppNativeGoogleResult=finish;
   try{window.PrayerPathAndroid.signInGoogle(hash)}catch(e){clearTimeout(timer);delete window.ppNativeGoogleResult;reject(e)}
  });
  if(result.status==='cancelled')return;
  if(result.status==='configuration')throw Error('Вход через Google не настроен в этой сборке.');
  if(result.status!=='ok'||!result.idToken)throw Error('Не удалось открыть вход через Google. Проверьте сервисы Google Play и настройки сборки.');
  accept(await request('/auth/v1/token?grant_type=id_token','POST',{provider:'google',id_token:result.idToken,nonce}));
  return;
 }
 let config=await request('/auth/v1/settings');
 if(!config.external?.google)throw Error('Вход через Google пока не настроен в Supabase. Нужно включить провайдера Google и добавить OAuth Client ID и Secret.');
 let url=API+'/auth/v1/authorize?provider=google&redirect_to='+encodeURIComponent(redirect());
 location.href=url;
}
function cloudProfile(){
 const v=$('view');
 if(!session){
  v.innerHTML=`<h1>Личный кабинет</h1><article><p>Дневник работает и без регистрации. Войдите для синхронизации и общения с друзьями.</p><form id="loginForm"><label for="email">Электронная почта</label><input id="email" type="email" required autocomplete="email" aria-describedby="recoverStatus"><label for="password">Пароль</label>${passwordField('password','required autocomplete="current-password"')}<p id="loginError" class="app-inline-error" role="alert"></p><p><button>Войти</button></p></form><button id="google" class="secondary"><svg class="google-mark" viewBox="0 0 48 48" aria-hidden="true"><path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5h6.7c3.9-3.6 6-8.8 6-14.9z"/><path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5.1c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44z"/><path fill="#FBBC05" d="M12.6 27.6a12 12 0 0 1 0-7.2v-5.3H5.8a20 20 0 0 0 0 17.8z"/><path fill="#EA4335" d="M24 12c3 0 5.7 1 7.8 3l5.8-5.8A19 19 0 0 0 24 4 20 20 0 0 0 5.8 15.1l6.8 5.3C14.2 15.6 18.7 12 24 12z"/></svg><span>Войти через Google</span></button><p><button id="register" class="secondary">Создать аккаунт</button> <button id="recover" class="secondary">Забыли пароль?</button></p><p id="recoverStatus" class="recover-status" role="status" hidden></p></article><p><button id="guestSettings" class="secondary">Настройки приложения</button> <button data-page="support" class="secondary">Обратная связь</button></p>`;
  $('loginForm').onsubmit=e=>{e.preventDefault();action(async()=>{accept(await request('/auth/v1/token?grant_type=password','POST',{email:$('email').value.trim(),password:$('password').value}));await readProfile()},$('loginError'))};
  $('google').onclick=()=>action(googleLogin);
  $('guestSettings').onclick=()=>go('settings');
  $('register').onclick=registration;
  const emailField=$('email'), recovery=$('recover'), status=$('recoverStatus');
  const recoveryMessage=(message,error=false)=>{status.textContent=message;status.hidden=!message;status.classList.toggle('input-error',error);if(error)emailField.setAttribute('aria-invalid','true');else emailField.removeAttribute('aria-invalid')};
  emailField.addEventListener('input',()=>recoveryMessage(''));
  recovery.onclick=async()=>{const email=emailField.value.trim();if(!email||!emailField.checkValidity()){recoveryMessage('Укажите электронную почту аккаунта, чтобы получить ссылку для сброса пароля.',true);emailField.focus();return}recovery.disabled=true;recoveryMessage('Отправляем запрос…');try{await request('/auth/v1/recover?redirect_to='+encodeURIComponent(redirect()),'POST',{email});recoveryMessage('Если аккаунт с этой почтой существует, на неё придёт ссылка для сброса пароля. Проверьте также папку «Спам».')}catch(err){recoveryMessage('Не удалось отправить запрос. '+err.message)}finally{recovery.disabled=false}};
  return;
 }
 let p=data.profile||{},full=[p.firstName,p.lastName].filter(Boolean).join(' ');
 if(!profileEditing){
  v.innerHTML=`<h1>Мой профиль</h1><article><div class="profile-summary">${avatar(p.avatar,p.firstName,p.lastName)}<div><h2>${esc(full||'Мой аккаунт')}</h2><small>${esc(session.user.email)}</small>${p.username?`<p>@${esc(p.username)}</p>`:''}</div></div><p>${p.discoverable?'Вас можно найти в молитвенном круге.':'Поиск вашего профиля отключён.'}</p><div class="actions"><button id="editProfile">Редактировать профиль</button><button id="openSettings" class="secondary">Настройки</button><button data-page="support" class="secondary">Обратная связь</button></div></article><button id="logout" class="secondary">Выйти из аккаунта</button><div id="directoryEntry"></div>`;attachDirectoryLink($('directoryEntry'));
  $('editProfile').onclick=()=>{profileEditing=true;render()};$('openSettings').onclick=()=>go('settings');
  $('logout').onclick=()=>action(async()=>{if(!await ask('Выйти из аккаунта?'))return;try{const uid=session?.user.id;if(uid)await turnOffPush(uid).catch(()=>{});await request('/auth/v1/logout','POST',{},await token())}finally{profileEditing=false;storeSession(null);loadAccount()}});
  return;
 }
 v.innerHTML=`<h1>Редактирование профиля</h1><article><div class="profile-photo profile-photo-editor">${avatar(p.avatar,p.firstName,p.lastName)}<div class="profile-photo-actions"><input id="avatarFile" type="file" accept="image/jpeg,image/png,image/webp" hidden><button id="pickAvatar" type="button" class="secondary"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M3 7h4l2-3h6l2 3h4v13H3Z"/><circle cx="12" cy="13" r="3"/></svg><span>Изменить фото</span></button>${p.avatar?'<button id="removeAvatar" type="button" class="secondary">Удалить фото</button>':''}</div></div><form id="profileForm"><label for="firstName">Имя</label><input id="firstName" required maxlength="80" value="${esc(p.firstName)}"><label for="lastName">Фамилия</label><input id="lastName" required maxlength="80" value="${esc(p.lastName)}"><label for="username">Никнейм для поиска</label><input id="username" maxlength="30" pattern="[a-zA-Z0-9_]{3,30}" placeholder="например, alex_prayer" value="${esc(p.username||'')}"><label><input id="discoverable" type="checkbox" ${p.discoverable?'checked':''}> Разрешить находить меня и отправлять запрос дружбы</label><div class="actions"><button type="submit">Сохранить</button><button id="cancelProfile" type="button" class="secondary">Отмена</button></div></form></article>`;
 $('cancelProfile').onclick=()=>{profileEditing=false;render()};
 $('profileForm').onsubmit=e=>{e.preventDefault();action(async()=>{let first=$('firstName').value.trim(),last=$('lastName').value.trim(),username=$('username').value.trim().toLowerCase()||null;if(!first||!last)throw Error('Укажите имя и фамилию');let changed=await request('/rest/v1/profiles?id=eq.'+session.user.id+'&select=id','PATCH',{first_name:first,last_name:last,username,discoverable:$('discoverable').checked},await token(),'return=representation');if(!changed.length)throw Error('Профиль не обновился');profileEditing=false;await readProfile()})};
 $('pickAvatar').onclick=()=>$('avatarFile').click();
 $('avatarFile').onchange=e=>{let f=e.target.files[0];if(f)action(async()=>updateAvatar(await encodeAvatar(f)))};
 if($('removeAvatar'))$('removeAvatar').onclick=()=>action(()=>updateAvatar(null));
}
function registration(){$('view').innerHTML=`<h1>Регистрация</h1><article><form id="regForm"><label>Имя</label><input id="regFirst" required maxlength="80" autocomplete="given-name"><label>Фамилия</label><input id="regLast" required maxlength="80" autocomplete="family-name"><label>Электронная почта</label><input id="regEmail" type="email" required autocomplete="email"><label>Пароль (от 8 символов)</label>${passwordField('regPass','minlength="8" required autocomplete="new-password"')}<label>Повторите пароль</label>${passwordField('regAgain','required autocomplete="new-password"')}<p><button>Зарегистрироваться</button></p></form><button data-page="profile" class="secondary">Назад</button></article>`;$('regForm').onsubmit=e=>{e.preventDefault();action(async()=>{let first=$('regFirst').value.trim(),last=$('regLast').value.trim(),pass=$('regPass').value,email=$('regEmail').value.trim();if(!first||!last||pass!==$('regAgain').value)throw Error('Проверьте имя, фамилию и совпадение паролей');let s=await request('/auth/v1/signup?redirect_to='+encodeURIComponent(redirect()),'POST',{email,password:pass,data:{first_name:first,last_name:last}});if(s.access_token){accept(s);await readProfile()}else{pendingConfirmation(email)}})}}
function pendingConfirmation(email){let v=$('view');v.innerHTML=`<h1>Подтвердите почту</h1><article><p>Мы отправили письмо на <strong>${esc(email)}</strong>. Откройте ссылку из письма на этом устройстве, чтобы подтвердить почту.</p><p>Если письма нет, проверьте папку «Спам». Повторная отправка может быть ограничена почтовым сервисом.</p><button id="resend">Отправить письмо повторно</button> <button data-page="profile" class="secondary">Перейти ко входу</button></article>`;$('resend').onclick=()=>action(async()=>{await request('/auth/v1/resend?redirect_to='+encodeURIComponent(redirect()),'POST',{type:'signup',email});appNotice('Запрос отправлен. Проверьте почту и папку «Спам».')})}
async function readProfile(){let rows=await request('/rest/v1/profiles?id=eq.'+session.user.id+'&select=first_name,last_name,username,avatar_url,discoverable','GET',undefined,await token());if(!rows.length){let u=session.user,first=u.user_metadata?.first_name||u.user_metadata?.given_name||'',last=u.user_metadata?.last_name||u.user_metadata?.family_name||'';await request('/rest/v1/profiles','POST',{id:u.id,first_name:first,last_name:last},await token());rows=await request('/rest/v1/profiles?id=eq.'+u.id+'&select=first_name,last_name,username,avatar_url,discoverable','GET',undefined,await token())}if(!rows.length)throw Error('Профиль не найден. Проверьте триггер регистрации и права на profiles в Supabase');const previous=JSON.stringify(data.profile);data.profile={firstName:rows[0].first_name,lastName:rows[0].last_name,username:rows[0].username,avatar:rows[0].avatar_url,discoverable:rows[0].discoverable};if(previous!==JSON.stringify(data.profile)){save();if(page==='profile'&&!profileEditing)render()}}
async function push(){if(!await confirmInApp('Синхронизация','Синхронизировать в облако?','Синхронизировать')||!session)return;let t=await token(),uid=session.user.id,remote=await request('/rest/v1/prayers?select=id','GET',undefined,t),ids=new Set(remote.map(x=>x.id));let n=0;for(let x of data.items){if(ids.has(x.id))continue;await request('/rest/v1/prayers','POST',{id:x.id,user_id:uid,title:x.title,description:x.description,category:x.category,bible_verse:x.verse||null,is_urgent:!!x.urgent,status:x.status,answer_text:x.answer||null,answered_at:x.answeredAt||null,created_at:x.created},t);n++}appNotice('Отправлено новых молитв: '+n+'; отметки дней пока остаются локальными.')}
async function pull(){let rows=await request('/rest/v1/prayers?select=*&deleted_at=is.null','GET',undefined,await token()),n=0;for(let x of rows){if(data.items.some(y=>y.id===x.id))continue;data.items.push({id:x.id,title:x.title,description:x.description,category:x.category,verse:x.bible_verse,urgent:x.is_urgent,status:x.status,answer:x.answer_text,answeredAt:x.answered_at?.slice(0,10),created:x.created_at,prayerDays:[]});if(!data.cats.includes(x.category))data.cats.push(x.category);n++}save();appNotice('Загружено новых молитв: '+n)}
async function callback(){let h=new URLSearchParams(location.hash.slice(1));if(!h.has('access_token')&&!h.has('error'))return;history.replaceState(null,'',location.pathname+location.search);if(!h.has('access_token')){go('profile');const status=$('recoverStatus');if(status){status.hidden=false;status.textContent='Не удалось завершить вход. Попробуйте войти через Google ещё раз или используйте электронную почту.'}return}await action(async()=>{let a=h.get('access_token'),u=await request('/auth/v1/user','GET',undefined,a);accept({access_token:a,refresh_token:h.get('refresh_token'),expires_in:Number(h.get('expires_in')||3600),user:u});if(h.get('type')==='recovery'){let p=prompt('Введите новый пароль (не менее 8 символов)');if(!p||p.length<8){storeSession(null);loadAccount();throw Error('Смена пароля отменена')}await request('/auth/v1/user','PUT',{password:p},a);appNotice('Пароль изменён')}await readProfile()})}

// Sync uses a per-account last-known snapshot; remote deletions are tombstones.
let syncing=false, syncTimer, syncMessage='Ожидание синхронизации';
const fields=x=>({title:x.title,description:x.description,category:x.category,bible_verse:x.verse||null,is_urgent:!!x.urgent,status:x.status,answer_text:x.answer||null,answered_at:x.answeredAt?x.answeredAt.slice(0,10)+'T00:00:00Z':null,archived_at:x.archivedAt||null});
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function fromRow(x,marks){return {id:x.id,title:x.title,description:x.description,category:x.category,verse:x.bible_verse,urgent:x.is_urgent,status:x.status,answer:x.answer_text,answeredAt:x.answered_at?.slice(0,10),archivedAt:x.archived_at||null,created:x.created_at,prayerDays:marks.filter(m=>m.prayer_id===x.id).map(m=>m.prayer_date)}}
function scheduleSync(){clearTimeout(syncTimer);syncTimer=setTimeout(syncNow,700)}
function syncStatus(s){syncMessage=s;connection();let el=$('syncState');if(el)el.textContent=s}
async function syncNow(){if(!session||!navigator.onLine||syncing||busy)return;syncing=true;let uid=session.user.id,k=accountKey(),snapshot=JSON.stringify(data.items),catSnapshot=JSON.stringify(data.cats),themeSnapshot=data.dark,fontSnapshot=data.fontSize;syncStatus('Синхронизация…');try{
let t=await token(), base=JSON.parse(localStorage.getItem(k+'-sync')||'{}'), local=JSON.parse(snapshot), rows=await request('/rest/v1/prayers?select=*&user_id=eq.'+uid,'GET',undefined,t), marks=await request('/rest/v1/prayer_marks?select=prayer_id,prayer_date&user_id=eq.'+uid,'GET',undefined,t);
let remote=new Map(rows.map(r=>[r.id,r])), lm=new Map(local.map(x=>[x.id,x]));
for(let [id,old] of Object.entries(base)){if(!lm.has(id)&&remote.has(id)&&!remote.get(id).deleted_at){if(!same(fields(fromRow(remote.get(id),marks)),fields(old)))throw Error('Удалённая запись изменилась. Сохраните резервную копию и проверьте: '+old.title);await request('/rest/v1/prayers?id=eq.'+id,'PATCH',{deleted_at:new Date().toISOString()},t)}}
for(let x of local){let r=remote.get(x.id),old=base[x.id];if(r?.deleted_at){if(!old||!same(fields(x),fields(old))||!same(days(x),days(old)))throw Error('Запись удалена на другом устройстве, но изменена здесь: '+x.title+'. Сохраните резервную копию.');continue}if(!r){await request('/rest/v1/prayers','POST',{id:x.id,user_id:uid,...fields(x),created_at:x.created},t)}else if(old&&!same(fields(x),fields(old))){if(!same(fields(fromRow(r,marks)),fields(old))&&!same(fields(x),fields(fromRow(r,marks))))throw Error('Запись изменена на двух устройствах. Сделайте резервную копию и разрешите конфликт вручную: '+x.title);let changed=await request('/rest/v1/prayers?id=eq.'+x.id+'&updated_at=eq.'+encodeURIComponent(r.updated_at)+'&select=id','PATCH',fields(x),t,'return=representation');if(changed.length!==1)throw Error('Запись одновременно изменилась на другом устройстве: '+x.title)}
let before=new Set(old?days(old):[]), current=new Set(days(x)), server=new Set(marks.filter(m=>m.prayer_id===x.id).map(m=>m.prayer_date));for(let d of current)if(!before.has(d)&&!server.has(d)){try{await request('/rest/v1/prayer_marks','POST',{prayer_id:x.id,user_id:uid,prayer_date:d},t)}catch(e){if(!/duplicate|unique/i.test(e.message))throw e}}for(let d of before)if(!current.has(d)&&server.has(d))await request('/rest/v1/prayer_marks?prayer_id=eq.'+x.id+'&user_id=eq.'+uid+'&prayer_date=eq.'+d,'DELETE',undefined,t);
}
// Category names merge across devices; settings use the last local change when present.
let remoteCats=await request('/rest/v1/categories?select=name&user_id=eq.'+uid,'GET',undefined,t);
let known=new Set(remoteCats.map(c=>c.name));
for(let c of data.cats)if(!known.has(c)){
 try{await request('/rest/v1/categories','POST',{user_id:uid,name:c},t)}
 catch(e){if(!/duplicate|unique/i.test(e.message))throw e}
 known.add(c);
}
let mergedCats=[...new Set([...data.cats,...known])];
let settings=await request('/rest/v1/user_settings?select=theme,font_size&user_id=eq.'+uid,'GET',undefined,t);
let previous=JSON.parse(localStorage.getItem(k+'-prefs')||'null');
let nextDark=data.dark,nextFont=Math.min(24,Math.max(14,Number(data.fontSize)||16));
if(settings.length){
 if(previous&&data.dark===previous.dark&&settings[0].theme!=='system')nextDark=settings[0].theme==='dark';
 else if(!previous&&settings[0].theme==='dark')nextDark=true;
 if(previous&&nextFont===(previous.fontSize||16))nextFont=Math.min(24,Math.max(14,Number(settings[0].font_size)||16));
 else if(!previous)nextFont=Math.min(24,Math.max(14,Number(settings[0].font_size)||16));
 if(settings[0].theme!==(nextDark?'dark':'light')||settings[0].font_size!==nextFont)await request('/rest/v1/user_settings?user_id=eq.'+uid,'PATCH',{theme:nextDark?'dark':'light',font_size:nextFont},t);
}
rows=await request('/rest/v1/prayers?select=*&user_id=eq.'+uid,'GET',undefined,t);marks=await request('/rest/v1/prayer_marks?select=prayer_id,prayer_date&user_id=eq.'+uid,'GET',undefined,t);let next=rows.filter(r=>!r.deleted_at).map(r=>fromRow(r,marks));if(accountKey()!==k)return;if(JSON.stringify(data.items)!==snapshot||JSON.stringify(data.cats)!==catSnapshot||data.dark!==themeSnapshot||data.fontSize!==fontSnapshot){scheduleSync();return}let backupKey=k+'-before-sync';if(!localStorage.getItem(backupKey))localStorage.setItem(backupKey,JSON.stringify(data));data.items=next;data.cats=[...new Set([...mergedCats,...next.map(x=>x.category)])].filter(c=>!deletedTopics().includes(c)&&c!=='Без категории');data.dark=nextDark;data.fontSize=nextFont;document.body.style.setProperty('--app-font-size',nextFont+'px');localStorage.setItem(k,JSON.stringify(data));localStorage.setItem(k+'-prefs',JSON.stringify({cats:data.cats,dark:data.dark,fontSize:data.fontSize}));localStorage.setItem(k+'-sync',JSON.stringify(Object.fromEntries(next.map(x=>[x.id,x]))));syncStatus('Обновлено: '+new Date().toLocaleTimeString('ru-RU'));if(page==='home'&&window.scrollY<8&&!document.querySelector('dialog[open]')&&(JSON.stringify(next)!==snapshot||JSON.stringify(data.cats)!==catSnapshot||nextDark!==themeSnapshot||nextFont!==fontSnapshot))render();
}catch(e){syncStatus('Ошибка синхронизации: '+e.message)}finally{syncing=false}}
window.addEventListener('online',()=>{scheduleSync();if(session)readProfile().catch(()=>{})});window.addEventListener('focus',()=>{scheduleSync();if(session)readProfile().catch(()=>{})});setInterval(syncNow,30000);

function avatar(url,first,last){return typeof url==='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(url)?`<img class="avatar" alt="Аватар" src="${esc(url)}">`:`<span class="avatar" aria-label="Аватар">${esc(((first||'')[0]||'')+((last||'')[0]||'')||'•')}</span>`}
async function encodeAvatar(file){if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>10000000)throw Error('Выберите JPG, PNG или WebP до 10 МБ');let img=await createImageBitmap(file);try{let c=document.createElement('canvas');c.width=c.height=160;let n=Math.min(img.width,img.height);let ctx=c.getContext('2d');ctx.fillStyle='#ffffff';ctx.fillRect(0,0,160,160);ctx.drawImage(img,(img.width-n)/2,(img.height-n)/2,n,n,0,0,160,160);let url=c.toDataURL('image/jpeg',.78);if(url.length>90000)throw Error('Фото слишком большое');return url}finally{img.close()}}
async function updateAvatar(url){let uid=session.user.id;let changed=await request('/rest/v1/profiles?id=eq.'+uid+'&select=id','PATCH',{avatar_url:url},await token(),'return=representation');if(!changed.length)throw Error('Не удалось обновить профиль на сервере');if(session?.user.id!==uid)return;await readProfile();if(page==='friends')peoplePage()}
const rpc=async(name,body)=>request('/rest/v1/rpc/'+name,'POST',body,await token());
function sharePrayerOptions(items,other,checked){
 const row=i=>`<label class="share-prayer-row"><input type="checkbox" data-share="${esc(i.id)}" data-other="${esc(other)}" ${checked(i)?'checked':''}><span>${esc(i.title)}</span><small class="share-prayer-status ${i.status==='answered'?'share-answered':''}">${i.status==='answered'?'Отвечена':i.status==='partial'?'Частично отвечена':'В молитве'}</small></label>`;
 const active=items.filter(i=>i.status!=='answered'),answered=items.filter(i=>i.status==='answered');
 return (active.length?'<p class="share-group-title">Текущие молитвы</p>'+active.map(row).join(''):'')+(answered.length?'<p class="share-group-title">Отвеченные молитвы</p><small>Ими можно не делиться. Открывайте их, если хотите поделиться свидетельством.</small>'+answered.map(row).join(''):'')||'<p>Сначала добавьте молитву.</p>';
}
async function peoplePage(){const viewer=session?.user.id;let v=$('view');if(!session){v.innerHTML='<h1>Друзья</h1><article><p>Войдите в аккаунт, чтобы найти друзей.</p>'+btn('Войти','profile')+'</article>';return}
v.innerHTML='<h1>Друзья</h1><article><h2>Глобальный поиск</h2><form id="peopleForm"><input id="peopleQuery" required minlength="2" maxlength="80" placeholder="Имя, фамилия или никнейм"><button>Найти</button></form><div id="peopleResults"></div></article><div id="network">Загрузка…</div>';
try{let [network,shares]=await Promise.all([rpc('pp_network',{}),rpc('pp_my_shares',{})]);if(page!=='friends'||session?.user.id!==viewer)return;
let uid=session.user.id,shareable=data.items.filter(i=>i.category!==GRATITUDE),accepted=network.filter(x=>x.status==='accepted');
const card=(x)=>{let other=x.requester===uid?x.recipient:x.requester;let state=x.status==='accepted'?'<span class="tag">Друг</span>':x.requester===uid?'<span class="tag">Заявка отправлена</span>':'<span class="tag">Входящая заявка</span>';let actions=x.status==='pending'&&x.recipient===uid?`<button data-friend-action="accept" data-connection="${x.id}">Принять</button> <button class="secondary" data-friend-action="decline" data-connection="${x.id}">Отклонить</button>`:`<button class="secondary" data-friend-action="remove" data-connection="${x.id}">${x.status==='accepted'?'Удалить из друзей':'Отменить заявку'}</button>`;let sharing='';if(x.status==='accepted'){let wildcard=shares.some(a=>a.friend===other&&a.prayer_id===null),checked=i=>wildcard||shares.some(a=>a.friend===other&&a.prayer_id===i.id),all=shareable.length?shareable.every(checked):wildcard;sharing=`<fieldset class="share-selection"><legend>Доступ к молитвам</legend><label><input type="checkbox" data-share="all" data-other="${other}" ${all?'checked':''} ${!shareable.length&&!wildcard?'disabled':''}> Открыть все мои молитвы</label><small>Включая отвеченные. Чтобы исключить их, снимите отдельные галочки.</small><details><summary>Открыть отдельные молитвы</summary>${sharePrayerOptions(shareable,other,checked)}</details><p class="share-status" role="status"></p></fieldset>`}const name=`<span data-user-text>${esc(x.first_name+' '+x.last_name)}</span>`;const person=`${avatar(x.avatar_url,x.first_name,x.last_name)}${name}`;return x.status==='accepted'?`<details class="friend-row" data-friend-name="${esc(x.first_name+' '+x.last_name+' '+(x.username||x.nickname||''))}"><summary class="person">${person}</summary><div class="friend-row-actions">${sharing}<p>${actions}</p></div></details>`:`<article><div class="person">${person}${state}</div><p>${actions}</p></article>`};
$('network').innerHTML='<h2>Мои друзья</h2><input id="localFriendSearch" type="search" placeholder="Поиск по друзьям"><div id="friendRows">'+accepted.map(card).join('')+'</div><p id="friendSearchEmpty" hidden>Друзья не найдены.</p><h2>Заявки в друзья</h2>'+(network.filter(x=>x.status!=='accepted').map(card).join('')||'<p>Нет заявок.</p>');
const filterFriends=()=>{const q=$('localFriendSearch').value.trim().toLowerCase();let count=0;for(const el of $('friendRows').children){el.hidden=!el.dataset.friendName.toLowerCase().includes(q);if(!el.hidden)count++}$('friendSearchEmpty').hidden=count>0};$('localFriendSearch').oninput=filterFriends;filterFriends();
$('peopleForm').onsubmit=async e=>{e.preventDefault();let q=$('peopleQuery').value.trim(),out=$('peopleResults');out.textContent='Поиск…';try{let rows=await rpc('search_profiles',{q});out.innerHTML=rows.map(x=>`<article class="person">${avatar(x.avatar_url,x.first_name,x.last_name)}<div><h2>${esc(x.first_name+' '+x.last_name)}</h2><button data-request="${x.id}" ${network.some(n=>n.requester===x.id||n.recipient===x.id)?'disabled':''}>Добавить в друзья</button></div></article>`).join('')||'Никого не найдено.'}catch(err){out.textContent='Ошибка поиска: '+err.message}};
}catch(err){if(page==='friends')$('network').textContent='Не удалось загрузить друзей: '+err.message+'. Выполните migration-0.6.1.sql в Supabase.'}}
document.addEventListener('click',e=>{let b=e.target.closest('[data-request],[data-friend-action]');if(!b||!session)return;action(async()=>{let t=await token();if(b.dataset.request)await request('/rest/v1/rpc/pp_request','POST',{other:b.dataset.request},t);else if(b.dataset.friendAction==='remove'){if(b.closest('.friend-row')&&!await confirmInApp('Удалить из друзей','Удалить этого друга?','Удалить',true))return;await request('/rest/v1/rpc/pp_remove','POST',{connection:b.dataset.connection},t)}else await request('/rest/v1/rpc/pp_respond','POST',{connection:b.dataset.connection,accept:b.dataset.friendAction==='accept'},t);await peoplePage()})});
document.addEventListener('change',async e=>{
 const input=e.target;if(!input.dataset.share)return;
 const box=input.closest('.share-selection'),all=box.querySelector('[data-share=all]'),items=[...box.querySelectorAll('[data-share]:not([data-share=all])')],status=box.querySelector('.share-status');
 const prior=items.map(i=>i===input?!i.checked:i.checked),priorAll=input===all?!all.checked:all.checked;
 if(input===all)items.forEach(i=>i.checked=all.checked);else all.checked=items.length>0&&items.every(i=>i.checked);
 box.disabled=true;status.textContent='Сохраняем доступ…';
 try{await rpc('pp_set_share_selection',{p_friend:input.dataset.other,p_ids:items.filter(i=>i.checked).map(i=>i.dataset.share)});status.textContent='Доступ обновлён.'}catch(err){items.forEach((i,n)=>i.checked=prior[n]);all.checked=priorAll;status.textContent=/pp_set_share_selection|schema cache/i.test(err.message)?'Нужно обновить базу Supabase перед изменением доступа.':err.message}finally{box.disabled=false;if(!items.length)all.disabled=!all.checked}
});

const passwordEye='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/><path class="eye-slash" d="m4 3 16 18"/></svg>';
function passwordField(id,attrs){return `<div class="password-field"><input id="${id}" type="password" ${attrs}><button type="button" class="eye-toggle" data-password="${id}" aria-label="Показать пароль" aria-controls="${id}">${passwordEye}</button></div>`}
document.addEventListener('click',e=>{let b=e.target.closest('[data-password]');if(!b)return;let input=$(b.dataset.password),visible=input.type==='password';input.type=visible?'text':'password';b.classList.toggle('revealed',visible);b.setAttribute('aria-label',visible?'Скрыть пароль':'Показать пароль')});
function friendFeedCacheKey(uid){return 'pp-friend-feed-v1-'+uid}
function friendFeedMarkup(rows,marks,offline){
 const checked=new Set((marks||[]).map(x=>x.prayer_id));
  return rows.map(x=>{
   const status=x.status==='answered'?'Отвечена':x.status==='partial'?'Частично отвечена':'В молитве';
   const date=new Date(x.created_at);
   return `<article class="friend-prayer" data-friend-prayer="${esc(x.id)}" data-status="${esc(x.status)}"><details class="friend-prayer-fold"><summary><span class="friend-prayer-meta"><span data-user-text>${esc(x.owner_name)}</span> · <span>${esc(x.category)}</span></span><strong data-user-text data-prayer-field="title">${esc(x.title)}</strong></summary><div class="friend-prayer-body"><div class="friend-marks"><span>${status}</span>${x.is_urgent&&x.status!=='answered'?'<span>Срочная просьба</span>':''}${x.created_at&&Number.isFinite(+date)?`<span>${dateOfInstant(date)}</span>`:''}</div><p data-user-text data-prayer-field="description">${esc(x.description)}</p>${x.bible_verse?`<p><em data-user-text data-prayer-field="bible_verse">${esc(x.bible_verse)}</em></p>`:''}${x.answer_text?`<p class="friend-answer"><strong>Ответ:</strong> <span data-user-text data-prayer-field="answer_text">${esc(x.answer_text)}</span></p>`:''}${!offline&&marks&&x.category!==GRATITUDE?`<button type="button" class="secondary friend-checkin" data-friend-checkin="${esc(x.id)}" aria-pressed="${checked.has(x.id)}">${checked.has(x.id)?'✓ Я помолился':'Я помолился'}</button>`:''}</div></details></article>`;
  }).join('')||'<p class="feed-empty">Друзья пока не поделились молитвами.</p>';
}
async function homeFriendFeed(out){
 const uid=session?.user.id;
 if(!uid){out.innerHTML='<p class="feed-empty">Войдите, чтобы увидеть молитвы, которыми с вами поделились.</p>'+btn('Войти','profile');return}
 const key=friendFeedCacheKey(uid);let saved=null;
 try{const value=JSON.parse(localStorage.getItem(key));if(Array.isArray(value))saved=value}catch{}
 const active=()=>out.isConnected&&session?.user.id===uid;
 const fallback=()=>{
  if(!active())return;
  if(saved!==null)out.innerHTML='<p class="feed-empty">Показаны сохранённые молитвы. Для обновления и отметок нужен интернет.</p>'+friendFeedMarkup(saved,null,true);
  else out.innerHTML='<p class="feed-empty">Не удалось загрузить молитвы друзей. Подключитесь к интернету, чтобы загрузить их.</p>';
  const retry=document.createElement('button');retry.type='button';retry.className='secondary';retry.textContent='Повторить';retry.onclick=()=>homeFriendFeed(out);out.append(retry);
 };
 if(!navigator.onLine){fallback();return}
 out.textContent='Загрузка…';
 try{
  const [rows,marks]=await Promise.all([rpc('pp_friend_prayers',{}),rpc('pp_friend_prayer_checkin_status',{}).catch(()=>null)]);
  if(!active())return;
  try{localStorage.setItem(key,JSON.stringify(rows))}catch{}
  out.innerHTML=friendFeedMarkup(rows,marks,false);
 }catch{fallback()}
}


function supportDate(s){const d=new Date(s);return Number.isFinite(+d)?dateOfInstant(d)+' · '+d.toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'}):''}
async function supportPage(){
 const root=$('view');
 if(!session){root.innerHTML='<h1>Обратная связь</h1><article><p>Войдите, чтобы написать разработчику и получить ответ здесь же.</p>'+btn('Войти','profile')+'</article>';return}
 const uid=session.user.id;
 root.innerHTML='<h1>Обратная связь</h1><div class="support-screen"><p role="status">Загрузка обращений…</p></div>';
 const view=root.querySelector('.support-screen'), alive=()=>view.isConnected&&session?.user.id===uid;
 let isAdmin=false, inbox=false, selected=null, busy=false, revision=0;
 const api=async(path,method,body)=>{let t=await token();if(!alive())throw Error('Экран изменился');return request(path,method,body,t)};
 const fail=(e,el)=>{if(alive())el.textContent=/pp_support_|schema cache|PGRST/i.test(e.message)?'Обратная связь пока не подключена на сервере.':e.message};
 async function show(id=null){
  const stamp=++revision;selected=id;
  view.innerHTML='<div class="support-content"><p role="status">Загрузка…</p></div>';
  const area=view.querySelector('.support-content'), active=()=>alive()&&stamp===revision;
  const path='/rest/v1/pp_support_threads?select=id,subject,created_at,owner_id';
  try{
   if(!id){
    const rows=await api(path+(inbox?'':'&owner_id=eq.'+encodeURIComponent(uid))+'&order=created_at.desc&limit=100');if(!active())return;
    area.innerHTML=(inbox?'':`<article class="support-compose"><h2>Написать разработчику</h2><p class="support-hint">Расскажите, что случилось или что стоит улучшить. Не указывайте пароли и личные сведения из молитв.</p><form id="supportNew"><label for="supportSubject">Тема</label><input id="supportSubject" required maxlength="120" placeholder="Например: не открывается молитва"><label for="supportBody">Сообщение</label><textarea id="supportBody" required maxlength="3000" placeholder="Опишите вопрос или предложение"></textarea><div class="support-submit"><small data-support-count>0 / 3000</small><button>Отправить</button></div><p role="status"></p></form></article>`)+`<h2>${inbox?'Обращения пользователей':'Мои обращения'}</h2><div class="support-list">${rows.map(x=>`<button type="button" class="secondary" data-support-thread="${esc(x.id)}"><strong>${esc(x.subject)}</strong><small>${supportDate(x.created_at)}</small></button>`).join('')||'<p>Пока нет обращений.</p>'}</div>`;
   }else{
    const key=encodeURIComponent(id), [rows,messages]=await Promise.all([api(path+'&id=eq.'+key),api('/rest/v1/pp_support_messages?select=from_developer,body,created_at&thread_id=eq.'+key+'&order=created_at.desc,id.desc&limit=100')]);if(!active())return;
    if(!rows.length)throw Error('Обращение недоступно');
    area.innerHTML=`<button type="button" class="secondary" data-support-back>← К обращениям</button><article class="support-thread"><div class="support-thread-heading"><h2 data-user-text>${esc(rows[0].subject)}</h2><button type="button" class="secondary support-delete" data-support-delete aria-label="Удалить обращение">${prayerActionIcon('delete')}</button></div><p role="status" data-support-delete-status></p>${messages.reverse().map(m=>`<div class="support-message ${m.from_developer?'developer-reply':''}"><strong>${m.from_developer?'Разработчик':inbox?'Пользователь':'Вы'}</strong> <small>${supportDate(m.created_at)}</small><p data-user-text>${esc(m.body)}</p></div>`).join('')}<form id="supportReply"><label for="replyBody">Ответ</label><textarea id="replyBody" required maxlength="3000" placeholder="Напишите ответ"></textarea><div class="support-submit"><small data-support-count>0 / 3000</small><button>Отправить ответ</button></div><p role="status"></p></form></article>`;
   }
  }catch(e){if(active()){area.innerHTML='<p role="status"></p><button type="button" class="secondary" data-support-retry>Повторить</button>';fail(e,area.querySelector('p'))}}
 }
 view.onclick=async e=>{let b=e.target.closest('button');if(!b||busy)return;if('supportDelete'in b.dataset){const id=selected;if(!id||!await confirmInApp('Удалить обращение','Обращение и ответы будут удалены у обеих сторон.','Удалить',true)||!alive()||selected!==id||busy)return;const status=view.querySelector('[data-support-delete-status]');busy=true;b.disabled=true;try{const removed=await api('/rest/v1/rpc/pp_support_delete','POST',{p_thread:id});if(removed!==true)throw Error('Обращение недоступно');if(alive())await show()}catch(err){if(alive())status.textContent=/pp_support_delete|schema cache/i.test(err.message)?'Для удаления обращений нужно обновить базу Supabase.':'Не удалось удалить обращение.'}finally{busy=false;b.disabled=false}return}if(b.dataset.supportThread)show(b.dataset.supportThread);else if('supportBack'in b.dataset)show();else if('supportRetry'in b.dataset)show(selected)};
 view.oninput=e=>{if(e.target.matches('textarea')){const counter=e.target.form?.querySelector('[data-support-count]');if(counter)counter.textContent=e.target.value.length+' / '+e.target.maxLength}};
 view.onsubmit=async e=>{e.preventDefault();if(busy)return;const f=e.target, status=f.querySelector('[role=status]'), b=f.querySelector('button');const fresh=f.id==='supportNew';if(fresh&&isAdmin)return;const body=$(fresh?'supportBody':'replyBody').value.trim(), subject=fresh?$('supportSubject').value.trim():'';if(!body||(fresh&&!subject)){status.textContent='Заполните все поля.';return}busy=true;b.disabled=true;try{const id=fresh?await api('/rest/v1/rpc/pp_support_open','POST',{p_subject:subject,p_body:body}):selected;if(!fresh)await api('/rest/v1/pp_support_messages','POST',{thread_id:id,from_developer:isAdmin&&inbox,body});if(alive())await show(id)}catch(err){fail(err,status)}finally{busy=false;b.disabled=false}};
 try{isAdmin=(await api('/rest/v1/rpc/pp_support_is_admin','POST',{}))===true;inbox=isAdmin;if(alive())await show()}catch(e){if(alive()){view.innerHTML='<article><p role="status"></p><button type="button" class="secondary" data-page="support">Повторить</button></article>';fail(e,view.querySelector('p'))}}
}

document.addEventListener('click',async e=>{
 const trigger=e.target.closest('[data-prayer-share]');if(!trigger||!session||document.getElementById('prayerShareDialog')||!data.items.some(i=>i.id===trigger.dataset.prayerShare&&i.category!==GRATITUDE))return;
 const uid=session.user.id,pid=trigger.dataset.prayerShare;
 const dialog=document.createElement('dialog');dialog.id='prayerShareDialog';dialog.setAttribute('aria-labelledby','prayerShareHeading');dialog.innerHTML='<form method="dialog"><h2 id="prayerShareHeading">Открыть молитву друзьям</h2><div id="prayerShareOptions">Загрузка…</div><p id="prayerShareStatus" role="status"></p><div class="prayer-share-actions"><button value="cancel" class="secondary">Отмена</button><button id="savePrayerShare" type="button" disabled>Сохранить</button></div></form>';document.body.append(dialog);dialog.addEventListener('close',()=>dialog.remove(),{once:true});dialog.showModal();
 const list=dialog.querySelector('#prayerShareOptions'),save=dialog.querySelector('#savePrayerShare'),status=dialog.querySelector('#prayerShareStatus');
 try{const [network,rules]=await Promise.all([rpc('pp_network',{}),rpc('pp_my_shares',{})]);if(!dialog.open||session?.user.id!==uid)return;const friends=network.filter(x=>x.status==='accepted');list.innerHTML=friends.map(x=>{const id=x.requester===uid?x.recipient:x.requester;const checked=rules.some(r=>r.friend===id&&(r.prayer_id===pid||r.prayer_id===null));return `<label><input type="checkbox" value="${esc(id)}" ${checked?'checked':''}> <span data-user-text>${esc(x.first_name+' '+x.last_name)}</span></label>`}).join('')||'Пока нет друзей.';save.disabled=!friends.length;
 save.onclick=async()=>{if(session?.user.id!==uid)return;save.disabled=true;status.textContent='Сохранение…';try{await rpc('pp_set_prayer_friends',{p_id:pid,p_friends:[...list.querySelectorAll('input:checked')].map(x=>x.value)});dialog.close()}catch(err){status.textContent=/pp_set_prayer_friends|schema cache/i.test(err.message)?'Нужно обновить базу Supabase перед изменением доступа.':/Sync this prayer/.test(err.message)?'Сначала синхронизируйте новые молитвы':'Не удалось сохранить доступ.';save.disabled=false}};
 }catch{list.textContent='Не удалось загрузить друзей.'}
});

async function inboxRequest(path,method='GET',body){return request('/rest/v1/pp_inbox'+path,method,body,await token())}
async function refreshInboxBadge(){const badge=$('inboxBadge'),uid=session?.user.id;if(!badge)return;if(!uid){badge.hidden=true;return}try{const rows=await inboxRequest('?select=id,kind&seen=eq.false&order=id.desc&limit=100');if(session?.user.id!==uid)return;badge.textContent=rows.length>=100?'99+':String(rows.length);badge.hidden=!rows.length;await showWebInboxAlerts(uid,rows)}catch{}}
function startInboxRefresh(){refreshInboxBadge();setInterval(()=>{if(!document.hidden||webNotifyEnabled())refreshInboxBadge()},30000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshInboxBadge()})}
async function inboxPage(v){
 v.innerHTML='<h1>Входящие уведомления</h1><div id="inboxItems">Загрузка…</div>';const out=$('inboxItems'),uid=session?.user.id,alive=()=>out.isConnected&&page==='inbox'&&session?.user.id===uid;
 if(!uid){out.innerHTML='<p>Войдите, чтобы увидеть уведомления.</p>'+btn('Войти','profile');return}
 try{const rows=await inboxRequest('?select=id,kind,created_at,seen&order=created_at.desc,id.desc&limit=100');if(!alive())return;
 const labels={friend_request:'Новая заявка в друзья',friend_accepted:'Вашу заявку в друзья приняли',prayer_shared:'Друг поделился молитвой'};
 out.innerHTML=(rows.some(r=>!r.seen)?'<p><button type="button" class="secondary" id="inboxMarkAll">Прочитать все</button></p>':'')+rows.map(r=>`<button type="button" class="inbox-row secondary" data-inbox-id="${esc(r.id)}" data-inbox-page="${r.kind==='prayer_shared'?'friend-prayers':'friends'}"><strong>${labels[r.kind]||''}</strong><small>${supportDate(r.created_at)}${r.seen?'':' · ●'}</small></button>`).join('')+(rows.length?'':'<p>Пока нет уведомлений.</p>');
 out.onclick=async e=>{const b=e.target.closest('button');if(!b||!alive())return;b.disabled=true;try{if(b.id==='inboxMarkAll'){const ids=rows.filter(r=>!r.seen).map(r=>Number(r.id)).filter(Number.isSafeInteger);if(ids.length)await inboxRequest('?id=in.('+ids.join(',')+')','PATCH',{seen:true});if(alive())inboxPage(v)}else if(b.dataset.inboxId){await inboxRequest('?id=eq.'+encodeURIComponent(b.dataset.inboxId),'PATCH',{seen:true});if(alive())go(b.dataset.inboxPage)}refreshInboxBadge()}catch(err){if(alive())appNotice(appErrorMessage(err),true)}finally{b.disabled=false}};
 }catch{if(alive())out.textContent='Не удалось загрузить уведомления.'}
}
async function attachDirectoryLink(container){const uid=session?.user.id;if(!uid||!container)return;try{if(await rpc('pp_can_view_directory',{})===true&&container.isConnected&&session?.user.id===uid)container.innerHTML=btn('Пользователи приложения','user-directory')}catch{}}
async function userDirectory(v){
 v.innerHTML='<h1>Пользователи приложения</h1><p>'+btn('← В профиль','profile')+'</p><div id="directoryRows" role="status">Загрузка…</div>';const out=$('directoryRows'),uid=session?.user.id;let offset=0;
 async function load(){try{if(!uid)throw Error();const rows=await rpc('pp_user_directory',{p_offset:offset});if(!out.isConnected||session?.user.id!==uid)return;out.querySelector('[data-directory-more]')?.remove();if(!offset)out.replaceChildren();out.insertAdjacentHTML('beforeend',rows.slice(0,50).map(r=>`<article class="directory-row"><div class="person">${avatar(r.avatar_url,r.first_name||'',r.last_name||'')}<div><strong data-user-text>${esc([r.first_name,r.last_name].filter(Boolean).join(' ')||r.username||r.email||'—')}</strong><div data-user-text>${esc(r.username?'@'+r.username:'')}</div><small data-user-text>${esc(r.email||'')}</small></div></div><small>${supportDate(r.created_at)}</small>${r.confirmed?'':'<small class="directory-pending">Почта не подтверждена</small>'}</article>`).join('')||(!offset?'<p>Пока нет аккаунтов.</p>':''));if(rows.length>50){out.insertAdjacentHTML('beforeend','<button type="button" data-directory-more>Показать ещё</button>');out.querySelector('[data-directory-more]').onclick=e=>{e.currentTarget.disabled=true;offset+=50;load()}}}catch{if(out.isConnected)out.textContent='Список пользователей недоступен.'}}
 await load();
}

function pushSettings(){return session&&typeof window.PrayerPathAndroid?.enableInboxPush==='function'?'<p><button type="button" class="secondary" id="pushToggle">'+(localStorage.getItem(accountKey()+'-push-enabled')?'Отключить push-уведомления':'Включить push-уведомления')+'</button></p>':''}
async function turnOffPush(uid){const key='pp-account-'+uid,device=localStorage.getItem(key+'-push-token');localStorage.removeItem(key+'-push-enabled');window.PrayerPathAndroid?.disableInboxPush?.();if(device){await rpc('pp_unbind_push_device',{p_token:device});localStorage.removeItem(key+'-push-token')}}
document.addEventListener('click',async e=>{const b=e.target.closest('#pushToggle'),uid=session?.user.id;if(!b||!uid)return;if(localStorage.getItem(accountKey()+'-push-enabled')){try{await turnOffPush(uid)}catch{appNotice('Не удалось отвязать устройство от аккаунта.',true)}if(session?.user.id===uid)render()}else{localStorage.setItem(accountKey()+'-push-enabled','1');window.PrayerPathAndroid.enableInboxPush()}});
window.addEventListener('ppPushToken',async e=>{const uid=session?.user.id,key=accountKey();if(!uid||!localStorage.getItem(key+'-push-enabled')||typeof e.detail!=='string')return;try{const t=await token();if(session?.user.id!==uid||!localStorage.getItem(key+'-push-enabled'))return;await request('/rest/v1/rpc/pp_bind_push_device','POST',{p_token:e.detail},t);if(session?.user.id===uid){localStorage.setItem(key+'-push-token',e.detail);if(page==='settings')render()}}catch{if(page==='settings')appNotice('Не удалось подключить push-уведомления.',true)}});
for(const event of ['ppPushPermissionDenied','ppPushUnavailable'])window.addEventListener(event,()=>{if(session){localStorage.removeItem(accountKey()+'-push-enabled');appNotice(event==='ppPushPermissionDenied'?'Разрешите уведомления в настройках Android.':'Не удалось подключить push-уведомления.',true);if(page==='settings')render()}});
function refreshAndroidPush(){if(session&&localStorage.getItem(accountKey()+'-push-enabled'))window.PrayerPathAndroid?.refreshInboxPush?.()}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshAndroidPush()});

function canWebNotify(){return !window.PrayerPathAndroid&&window.isSecureContext&&'Notification' in window&&'serviceWorker' in navigator}
function webNotifyEnabled(){return !!session&&canWebNotify()&&Notification.permission==='granted'&&localStorage.getItem(accountKey()+'-web-inbox')==='1'}
function webNotificationSettings(){return session&&canWebNotify()?`<p><button type="button" class="secondary" id="webNotifyToggle">${webNotifyEnabled()?'Отключить уведомления браузера':'Включить уведомления браузера'}</button></p>`:''}
function showPushInvitation(){
 if(!session||$('pushInvite')||tourIndex>=0||!localStorage.getItem('pp-tour-seen'))return;
 const android=typeof window.PrayerPathAndroid?.enableInboxPush==='function';
 if(!android&&(!canWebNotify()||Notification.permission==='denied'))return;
 const key=accountKey();if(localStorage.getItem(key+'-notify-invite')||localStorage.getItem(key+'-push-enabled')||webNotifyEnabled())return;
 const box=document.createElement('aside');box.id='pushInvite';box.setAttribute('aria-labelledby','pushInviteTitle');box.innerHTML=`<strong id="pushInviteTitle">Включить уведомления?</strong><p>${android?'Узнавайте о заявках в друзья и открытых вам молитвах, даже когда приложение закрыто.':'Узнавайте о заявках в друзья и открытых вам молитвах, пока сайт открыт.'}</p><div><button type="button" class="secondary" data-invite-later>Не сейчас</button><button type="button" data-invite-enable>Включить</button></div>`;
 box.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(!session||accountKey()!==key){box.remove();return}localStorage.setItem(key+'-notify-invite','1');box.remove();if(b.hasAttribute('data-invite-enable')){if(android){localStorage.setItem(key+'-push-enabled','1');window.PrayerPathAndroid.enableInboxPush()}else enableWebNotifications()}};
 document.body.append(box);
}
async function enableWebNotifications(){const uid=session?.user.id;if(!uid||!canWebNotify())return;try{const permission=await Notification.requestPermission();if(session?.user.id!==uid)return;if(permission!=='granted'){appNotice('Разрешите уведомления в настройках браузера.',true);return}localStorage.setItem(accountKey()+'-web-inbox','1');webNoticeCursor.delete(uid);refreshInboxBadge();if(page==='settings')render()}catch{appNotice('Не удалось включить уведомления браузера.',true)}}
const webNoticeCursor=new Map();
async function showWebInboxAlerts(uid,rows){if(session?.user.id!==uid||!webNotifyEnabled())return;const newest=Number(rows[0]?.id)||0,prev=webNoticeCursor.get(uid);if(prev===undefined){webNoticeCursor.set(uid,newest);return}if(newest<=prev)return;webNoticeCursor.set(uid,newest);const row=rows[0],bodies={friend_request:'Вам отправили заявку в друзья',friend_accepted:'Вашу заявку в друзья приняли',prayer_shared:'Друг открыл вам доступ к молитве'};if(!bodies[row.kind])return;const reg=await navigator.serviceWorker.getRegistration();if(reg&&session?.user.id===uid&&webNotifyEnabled())await reg.showNotification(uiText('Молитвенный путь'),{body:uiText(bodies[row.kind]),tag:'pp-inbox-'+row.id,icon:'./icon-192.png'})}
document.addEventListener('click',e=>{if(!e.target.closest('#webNotifyToggle')||!session)return;if(webNotifyEnabled()){localStorage.removeItem(accountKey()+'-web-inbox');webNoticeCursor.delete(session.user.id);render()}else enableWebNotifications()});

document.addEventListener('click',async e=>{const b=e.target.closest('[data-friend-checkin]'),uid=session?.user.id;if(!b||b.disabled||!uid)return;const next=b.getAttribute('aria-pressed')!=='true';b.disabled=true;try{await rpc('pp_friend_prayer_checkin',{p_id:b.dataset.friendCheckin,p_done:next});if(b.isConnected&&session?.user.id===uid){b.setAttribute('aria-pressed',String(next));b.textContent=next?'✓ Я помолился':'Я помолился'}}catch{if(b.isConnected)appNotice('Не удалось сохранить отметку о молитве.',true)}finally{b.disabled=false}});
async function loadMyPrayerCheckins(root){const uid=session?.user.id;if(!uid||!root)return;const nodes=[...root.querySelectorAll('[data-checkin-count]')];for(let i=0;i<nodes.length;i+=100){const chunk=nodes.slice(i,i+100);try{const rows=await rpc('pp_my_prayer_checkin_counts',{p_ids:chunk.map(n=>n.dataset.checkinCount)});if(session?.user.id!==uid||!root.isConnected)return;const map=new Map(rows.map(r=>[r.prayer_id,r.people]));for(const n of chunk){const count=map.get(n.dataset.checkinCount);if(n.isConnected&&Number(count)>0){const text=document.createElement('span');text.textContent='За эту нужду помолились';n.replaceChildren(text,document.createTextNode(': '+count));n.hidden=false}}}catch{return}}}
