const GRATITUDE='Благодарности Богу';
const DEFAULT_TOPICS=['Мой духовный рост','Прославление Бога','Семья','Близкие и друзья','Здоровье','Учёба и работа','Церковь','Миссионерское служение','Другие нужды'];
const FALLBACK_TOPIC='Другие нужды';
function deletedTopics(){try{return JSON.parse(localStorage.getItem(accountKey()+'-deleted-topics'))||[]}catch{return []}}
function storeDeletedTopics(names){localStorage.setItem(accountKey()+'-deleted-topics',JSON.stringify([...new Set(names)]))}
const deviceColors=window.matchMedia?.('(prefers-color-scheme: dark)');
const themeMode=()=>localStorage.getItem('pp-theme-mode')||'manual';
function systemDark(){try{const android=window.PrayerPathAndroid;if(typeof android?.isSystemDark==='function')return android.isSystemDark()===true}catch{}return !!deviceColors?.matches}
const darkNow=()=>themeMode()==='system'?systemDark():themeMode()==='dark'||(themeMode()==='manual'&&data.dark);
function displayDate(value){const m=String(value??'').match(/^(\d{4})-(\d{2})-(\d{2})/);return m?`${m[3]}-${m[2]}-${m[1]}`:''}
function dateOfInstant(value){if(!value)return '';const d=new Date(value);return Number.isFinite(+d)?[d.getDate(),d.getMonth()+1,d.getFullYear()].map((n,i)=>String(n).padStart(i===2?4:2,'0')).join('-'):''}
const allTopics=()=>[...new Set([...data.cats,...data.items.map(x=>x.category),GRATITUDE].filter(c=>c&&c!=='Без категории'&&!deletedTopics().includes(c)))];
function hiddenTopics(){try{return JSON.parse(localStorage.getItem(accountKey()+'-hidden-topics'))||[]}catch{return []}}
const visibleTopics=()=>allTopics().filter(c=>c===GRATITUDE||!hiddenTopics().includes(c));
function addTopic(raw){const c=raw.trim();if(!c)return false;const found=allTopics().find(x=>x.toLocaleLowerCase('ru')===c.toLocaleLowerCase('ru'));if(found){const hidden=hiddenTopics();if(!hidden.includes(found))return false;localStorage.setItem(accountKey()+'-hidden-topics',JSON.stringify(hidden.filter(x=>x!==found)));return true}const deleted=deletedTopics(),old=deleted.find(x=>x.toLocaleLowerCase('ru')===c.toLocaleLowerCase('ru'));if(old)storeDeletedTopics(deleted.filter(x=>x!==old));data.cats.push(old||c);save();return true}
function topicsSettings(v){
 v.innerHTML=`<h1>Темы и категории</h1><p>${btn('← Настройки','settings')}</p><article><p>Скрытая тема исчезнет из списка тем и из выбора для новых молитв. Существующие записи останутся в «Моих молитвах» со своей категорией. Тему можно вернуть в любой момент.</p><form id="topicForm" class="topic-form"><label for="topicName">Новая тема</label><div class="actions"><input id="topicName" required maxlength="80"><button>Добавить</button></div><p id="topicError" role="status"></p></form><ul class="topic-manager">${allTopics().map(c=>`<li><span>${esc(c)}</span><div class="topic-actions">${c===GRATITUDE?'<small>Раздел благодарностей</small>':`<button type="button" class="secondary" data-topic-toggle="${esc(c)}">${hiddenTopics().includes(c)?'Вернуть':'Скрыть'}</button><button type="button" class="danger" data-topic-delete="${esc(c)}">Удалить</button>`}</div></li>`).join('')}</ul><button type="button" class="secondary" id="resetTopics">Сбросить темы к исходным</button></article>`;
 $('topicForm').onsubmit=e=>{e.preventDefault();if(addTopic($('topicName').value))render();else $('topicError').textContent='Введите новое название категории.'};
}
const artChoices={light:[['garden','Утренний сад'],['hills','Мятные холмы'],['paper','Льняная бумага'],['plain','Без рисунка']],dark:[['canopy','Лесная крона'],['branches','Золотые ветви'],['twilight','Сумеречный лес'],['plain','Без рисунка']]};
function artFor(mode){const old=mode==='dark'?localStorage.getItem('prayer-art'):null;const value=localStorage.getItem('pp-art-'+mode)||old;return artChoices[mode].some(([x])=>x===value)?value:artChoices[mode][0][0]}
function artStrength(mode){return Math.max(0,Math.min(100,Number(localStorage.getItem('pp-art-strength-'+mode)??(mode==='dark'?localStorage.getItem('prayer-bg'):null)??80)))||0}
function chosenDarkPalette(){const selected=window.PrayerPathAndroid?localStorage.getItem('pp-android-dark-palette-v2'):data.darkPalette;return ['forest','midnight','graphite'].includes(selected)?selected:'forest'}
function applyAppearance(){const dark=darkNow(),mode=dark?'dark':'light';document.body.classList.toggle('dark',dark);document.body.dataset.art=artFor(mode);document.body.dataset.palette=dark?chosenDarkPalette(): (['mint','cream','sky'].includes(data.lightPalette)?data.lightPalette:'mint');document.body.style.setProperty('--branch-opacity',artStrength(mode)/100)}
const sunIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m0-14-1.5 1.5m-11 11L5 19"/></svg>';
const moonIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.6 8.6 0 1 0 20.5 15.5Z"/></svg>';
function appearanceControls(){return `<div class="appearance-top"><div><h2>Оформление</h2><p>Выберите, как выглядит приложение.</p></div><button type="button" id="appearanceToggle" aria-label="Переключить светлую и тёмную тему"><span class="theme-icons">${sunIcon}${moonIcon}</span><span id="activeTheme"></span></button></div><label class="device-theme"><span><strong>Как на устройстве</strong><small>Автоматически менять светлую и тёмную тему</small></span><input id="deviceTheme" type="checkbox" role="switch" ${themeMode()==='system'?'checked':''}></label><div class="appearance-options">${['light','dark'].map(m=>`<details class="appearance-group" ${m===(darkNow()?'dark':'light')?'open':''}><summary>${m==='light'?sunIcon:moonIcon}<strong>${m==='light'?'Светлая тема':'Тёмная тема'}</strong></summary><div class="appearance-body"><p>Палитра</p><div class="palette-grid">${paletteOptions(m)}</div><fieldset class="art-picker"><legend>Фон</legend><div class="art-grid">${artChoices[m].map(([x,t])=>`<button type="button" class="art-tile" data-art-mode="${m}" data-art-id="${x}" aria-pressed="${artFor(m)===x}"><span class="art-preview" aria-hidden="true"></span><span class="art-name">${t}</span></button>`).join('')}</div></fieldset><label for="strength-${m}">Интенсивность фона</label><input id="strength-${m}" data-art-strength="${m}" type="range" min="0" max="100" value="${artStrength(m)}"></div></details>`).join('')}</div>`}
function updateAppearanceLabel(){const b=$('appearanceToggle');if(b){const dark=darkNow();b.classList.toggle('is-dark',dark);$('activeTheme').textContent=dark?'Тёмная':'Светлая'}}
function changeTheme(mode){localStorage.setItem('pp-theme-mode',mode);applyAppearance();updateAppearanceLabel();const sw=$('deviceTheme');if(sw)sw.checked=mode==='system'}
function refreshDeviceTheme(){if(themeMode()==='system'){applyAppearance();updateAppearanceLabel()}}
deviceColors?.addEventListener?.('change',refreshDeviceTheme);
window.addEventListener('prayerpaththemechange',refreshDeviceTheme);
document.addEventListener('change',e=>{const a=e.target;if(a.id==='deviceTheme')changeTheme(a.checked?'system':darkNow()?'dark':'light')});
document.addEventListener('input',e=>{const a=e.target;if(a.dataset.artStrength){localStorage.setItem('pp-art-strength-'+a.dataset.artStrength,a.value);applyAppearance()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-topic-toggle]');if(!b)return;const c=b.dataset.topicToggle,h=hiddenTopics();localStorage.setItem(accountKey()+'-hidden-topics',JSON.stringify(h.includes(c)?h.filter(x=>x!==c):[...h,c]));render()});

function chooseTopicAction(title,description,hasPrayers,allowDeletePrayers){
 const d=$('topicChoice');$('topicChoiceTitle').textContent=title;$('topicChoiceDescription').textContent=description;
 $('topicKeep').textContent=hasPrayers?'Оставить молитвы':'Подтвердить';$('topicPurge').hidden=!allowDeletePrayers;d.returnValue='cancel';d.showModal();
 return new Promise(resolve=>d.addEventListener('close',()=>resolve(d.returnValue),{once:true}));
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='appearanceToggle'){changeTheme(darkNow()?'light':'dark');return}
 const reset=b.id==='resetTopics',topic=b.dataset.topicDelete;
 if((!reset&&!topic)||topic===GRATITUDE||$('topicChoice').open)return;
 const key=accountKey(),names=reset?allTopics().filter(c=>c!==GRATITUDE&&!DEFAULT_TOPICS.includes(c)):[topic];
 const count=data.items.filter(x=>names.includes(x.category)).length;
 const target=!reset&&(topic===FALLBACK_TOPIC||deletedTopics().includes(FALLBACK_TOPIC))?'Без категории':FALLBACK_TOPIC;
 const result=await chooseTopicAction(reset?'Сбросить темы?':`Удалить тему «${topic}»?`,count?`В выбранных темах есть молитвы: ${count}. Можно сохранить их в разделе «Мои молитвы» (категория «${target}») или удалить вместе с темами.`:reset?'Стандартные темы вернутся, добавленные вами исчезнут.':'Тема исчезнет из списка и формы молитвы.',count>0,count>0);
 if(result==='cancel'||!['keep','purge'].includes(result)||accountKey()!==key)return;
 if(result==='purge')data.items=data.items.filter(x=>!names.includes(x.category));
 else if(count){data.items=data.items.map(x=>names.includes(x.category)?{...x,category:target}:x);if(!data.cats.includes(target)&&target!=='Без категории')data.cats.push(target)}
 const gone=[...deletedTopics(),...names];storeDeletedTopics(reset?gone.filter(c=>!DEFAULT_TOPICS.includes(c)):gone);
 localStorage.setItem(key+'-hidden-topics',JSON.stringify(reset?[]:hiddenTopics().filter(c=>c!==topic)));
 data.cats=reset?[...DEFAULT_TOPICS]:data.cats.filter(c=>c!==topic);save();render();
});

function syncCategoryPicker(){
 const select=$('category'),trigger=$('categoryTrigger'),choices=$('categoryChoices');
 const chosen=select.selectedOptions[0];$('categoryValue').textContent=chosen?.value||'';
 choices.replaceChildren(...Array.from(select.options,o=>{const b=document.createElement('button');b.type='button';b.className='category-option';b.textContent=o.value;b.setAttribute('aria-pressed',String(o.value===select.value));b.onclick=()=>{select.value=o.value;syncCategoryPicker();trigger.focus()};return b}));
 trigger.setAttribute('aria-expanded','false');choices.hidden=true;
}
function setupCategoryPicker(){const trigger=$('categoryTrigger'),choices=$('categoryChoices');trigger.onclick=()=>{choices.hidden=!choices.hidden;trigger.setAttribute('aria-expanded',String(!choices.hidden));if(!choices.hidden)choices.querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest'})};trigger.closest('.category-picker').addEventListener('keydown',e=>{if(e.key==='Escape'&&!choices.hidden){e.preventDefault();e.stopPropagation();choices.hidden=true;trigger.setAttribute('aria-expanded','false');trigger.focus()}})}

const openedPrayerRows=new Set();
function prayerRowOrder(){try{return JSON.parse(localStorage.getItem(accountKey()+'-prayer-row-order'))||[]}catch{return []}}
function orderPrayerRows(rows){const mode=prayerSortMode();if(mode!=='manual')return [...rows].sort((x,y)=>(mode==='oldest'?-1:1)*String(y.created||'').localeCompare(String(x.created||'')));const order=prayerRowOrder(),rank=new Map(order.map((id,i)=>[id,i]));return [...rows].sort((x,y)=>{const a=rank.get(x.id),b=rank.get(y.id);return (a===undefined?-1:a)-(b===undefined?-1:b)||String(y.created||'').localeCompare(String(x.created||''))})}
function compactPrayerRow(x,full){const id=esc(x.id),done=days(x).includes(today()),label=done?'Отменить отметку':'Я помолился';return `<section class="prayer-row"><div class="prayer-row-head">${prayerSortMode()==='manual'?`<div class="prayer-movers"><button data-move-prayer="${id}" data-dir="-1" aria-label="↑ Выше">↑</button><button data-move-prayer="${id}" data-dir="1" aria-label="↓ Ниже">↓</button></div>`:''}<button class="prayer-row-title" type="button" data-open-prayer="${id}" aria-expanded="${openedPrayerRows.has(x.id)}"><span data-user-text>${esc(x.title)}</span><span aria-hidden="true">›</span></button><button class="prayer-row-check" type="button" ${done?'data-unpray':'data-pray'}="${id}" aria-label="${label}" aria-pressed="${done}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/></svg></button></div><div class="prayer-row-detail" ${openedPrayerRows.has(x.id)?'':'hidden'}>${full}</div></section>`}
document.addEventListener('click',e=>{const toggle=e.target.closest('[data-open-prayer]'),move=e.target.closest('[data-move-prayer]'),reset=e.target.closest('[data-reset-prayer-order]');if(toggle){const id=toggle.dataset.openPrayer,open=!openedPrayerRows.has(id);if(open)openedPrayerRows.add(id);else openedPrayerRows.delete(id);toggle.setAttribute('aria-expanded',String(open));toggle.closest('.prayer-row').querySelector('.prayer-row-detail').hidden=!open}else if(reset||move){const key=accountKey()+'-prayer-row-order';if(reset)localStorage.removeItem(key);else{const ids=[...document.querySelectorAll('#records [data-open-prayer]')].map(b=>b.dataset.openPrayer),old=orderPrayerRows(data.items).map(x=>x.id),i=ids.indexOf(move.dataset.movePrayer),other=ids[i+Number(move.dataset.dir)];if(!other)return;const a=old.indexOf(ids[i]),b=old.indexOf(other);[old[a],old[b]]=[old[b],old[a]];localStorage.setItem(key,JSON.stringify(old))}render()}});

function renderGratitude(v){
 const notes=data.items.filter(x=>x.category===GRATITUDE).sort((a,b)=>String(b.created).localeCompare(String(a.created)));
 v.innerHTML=`<section class="gratitude-intro"><span aria-hidden="true">✦</span><h1>Дневник благодарностей</h1><p>Запишите, за что вы благодарны Богу сегодня.</p><small>Личный дневник · друзья не видят эти записи</small></section><p><button type="button" data-gratitude-edit="">＋ Записать благодарность</button></p><div class="gratitude-notes">${notes.map(n=>`<details class="gratitude-note"><summary><span data-user-text>${esc(n.title)}</span><small>${esc(displayDate(n.created))}</small></summary><div class="gratitude-note-body"><p class="gratitude-text" data-user-text>${esc(n.description)}</p><div class="gratitude-note-tools"><button type="button" class="secondary" data-gratitude-edit="${esc(n.id)}" aria-label="Редактировать"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 16-1 5 5-1L20 8l-4-4Z M14 6l4 4"/></svg></button><button type="button" class="secondary gratitude-delete" data-delete="${esc(n.id)}" aria-label="Удалить"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 10v7m4-7v7"/></svg></button></div></div></details>`).join('')||'<article>Начните с одной благодарности. Даже небольшой.</article>'}</div>`;
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-gratitude-edit]');if(!b)return;const note=data.items.find(x=>x.id===b.dataset.gratitudeEdit&&x.category===GRATITUDE);const d=document.createElement('dialog');d.className='gratitude-dialog';d.setAttribute('aria-labelledby','gratitudeTitle');d.innerHTML=`<form><h2 id="gratitudeTitle">${note?'Редактирование благодарности':'Новая благодарность'}</h2><label for="gratitudeName">Название (необязательно)</label><input id="gratitudeName" maxlength="120" value="${esc(note?.title||'')}"><label for="gratitudeText">За что вы благодарны Богу?</label><textarea id="gratitudeText" rows="5" required>${esc(note?.description||'')}</textarea><div class="actions"><button type="submit">Сохранить</button><button type="button" class="secondary" id="gratitudeCancel">Отмена</button></div></form>`;document.body.append(d);d.addEventListener('close',()=>d.remove(),{once:true});d.querySelector('#gratitudeCancel').onclick=()=>d.close();d.querySelector('form').onsubmit=event=>{event.preventDefault();const description=d.querySelector('textarea').value.trim();if(!description)return;const title=d.querySelector('input').value.trim()||description.split('\n')[0].slice(0,80);const entry={...(note||{}),id:note?.id||crypto.randomUUID(),created:note?.created||new Date().toISOString(),title,description,category:GRATITUDE,status:'active',urgent:false,archivedAt:null,prayerDays:note?.prayerDays||[],answer:note?.answer||'',verse:note?.verse||'',answeredAt:null};data.items=note?data.items.map(x=>x.id===note.id?entry:x):[entry,...data.items];save();d.close();render()};d.showModal()});
function prayerSortMode(){return localStorage.getItem(accountKey()+'-prayer-sort')||(prayerRowOrder().length?'manual':'newest')}
function prayerSortBar(){return `<div class="prayer-sort-controls"><span>Сортировка</span>${[['newest','Сначала новые'],['oldest','Сначала старые'],['manual','Вручную']].map(([mode,label])=>`<button type="button" class="secondary" data-prayer-sort="${mode}" aria-pressed="${prayerSortMode()===mode}">${label}</button>`).join('')}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-prayer-sort]');if(b){localStorage.setItem(accountKey()+'-prayer-sort',b.dataset.prayerSort);render()}});
function prayerActionIcon(name){const paths={share:'M7 12l10-6M7 12l10 6 M7 12a2 2 0 1 0-4 0 2 2 0 0 0 4 0Zm14-7a2 2 0 1 0-4 0 2 2 0 0 0 4 0Zm0 14a2 2 0 1 0-4 0 2 2 0 0 0 4 0Z',answer:'M4 4h16v12h-8l-5 4v-4H4z M8 10h8m-4-3v6',edit:'m4 16-1 5 5-1L20 8l-4-4Z M14 6l4 4',archive:'M3 4h18v5H3z M5 9v11h14V9 M9 13h6',delete:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 10v7m4-7v7'};return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[name]}"/></svg>`}

function confirmInApp(title,message,action='Подтвердить',danger=false){
 if(document.getElementById('appConfirm'))return Promise.resolve(false);
 return new Promise(resolve=>{const d=document.createElement('dialog');d.id='appConfirm';d.setAttribute('aria-labelledby','appConfirmTitle');d.setAttribute('aria-describedby','appConfirmMessage');d.innerHTML=`<form method="dialog"><h2 id="appConfirmTitle">${esc(title)}</h2><p id="appConfirmMessage">${esc(message)}</p><div class="app-confirm-actions"><button type="submit" value="cancel" class="secondary" autofocus>Отмена</button><button type="submit" value="yes" class="${danger?'danger':''}">${esc(action)}</button></div></form>`;document.body.append(d);d.addEventListener('close',()=>{const yes=d.returnValue==='yes';d.remove();resolve(yes)},{once:true});d.showModal()});
}

document.addEventListener('click',e=>{const b=e.target.closest('[data-art-mode][data-art-id]');if(!b)return;const {artMode:m,artId:id}=b.dataset;if(!artChoices[m]?.some(([x])=>x===id))return;localStorage.setItem('pp-art-'+m,id);applyAppearance();for(const tile of b.closest('.art-grid').querySelectorAll('button'))tile.setAttribute('aria-pressed',String(tile===b))});

function appErrorMessage(error){const text=String(error?.message||'');if(/failed to fetch|networkerror|load failed|network request failed/i.test(text))return 'Нет связи с сервером. Проверьте интернет и попробуйте снова.';if(/^Неверная почта или пароль/.test(text))return 'Неверная почта или пароль. Попробуйте снова.';return text&&!/https?:\/\/|<[^>]*>/.test(text)&&text.length<=220?text:'Не удалось выполнить действие. Попробуйте снова.'}
function appNotice(message,error=false){let box=document.getElementById('appNotice');if(!box){box=document.createElement('aside');box.id='appNotice';document.body.append(box)}clearTimeout(box.noticeTimer);box.classList.toggle('notice-error',error);const text=document.createElement('span');text.setAttribute('role',error?'alert':'status');text.textContent=message;const close=document.createElement('button');close.type='button';close.textContent='×';close.setAttribute('aria-label','Закрыть');close.onclick=()=>box.remove();box.replaceChildren(text,close);if(!error)box.noticeTimer=setTimeout(()=>box.remove(),5000)}

async function finishStartup(){
 const cover=$('startupCover');if(!cover)return;
 // Wait only for local visual assets, never for account or network requests.
 const art=document.body.dataset.art;
 const files=art==='canopy'?[chosenDarkPalette()==='forest'?'warm-depth.jpg':'forest-canopy.jpg']:art==='twilight'?['warm-depth.jpg']:art==='garden'?['morning-garden.jpg']:art==='branches'?['branches.svg']:art==='hills'?['landscape.svg']:[];
 await Promise.race([Promise.allSettled(files.map(src=>{const img=new Image();img.src=src;return img.decode()})),new Promise(resolve=>setTimeout(resolve,850))]);
 requestAnimationFrame(()=>{requestAnimationFrame(()=>{cover.remove();window.PrayerPathAndroid?.startupReady?.();startFirstTour()})});
}

const tourSteps=[
 ['home','Добро пожаловать!','Начнём с главной. Здесь собраны быстрые переходы к молитвам и личному дневнику.'],
 ['all','Мои молитвы','Здесь можно записать нужду. Нажмите на название записи, чтобы прочитать её, или на галочку, чтобы отметить молитву на сегодня.'],
 ['gratitude','Дневник благодарностей','Записывайте, за что вы благодарны Богу. Эти записи видны только вам.'],
 ['mode','Время молитвы','Следуйте шагам молитвы и открывайте библейские отрывки прямо здесь.'],
 ['friends','Друзья','После входа можно найти друга и открыть ему только те молитвы, которыми вы хотите поделиться.'],
 ['inbox','Входящие уведомления','Колокольчик хранит заявки в друзья и сообщения об открытых вам молитвах. Напоминания о молитве находятся в настройках.']
];
let tourIndex=-1;
function startTour(){if(tourIndex>=0)return;$('pushInvite')?.remove();tourIndex=0;paintTour()}
function startFirstTour(){if(!localStorage.getItem('pp-tour-seen'))startTour();else showPushInvitation()}
function endTour(){tourIndex=-1;localStorage.setItem('pp-tour-seen','1');$('appTour')?.remove();go('home');showPushInvitation()}
function paintTour(){
 const [screen,title,text]=tourSteps[tourIndex];go(screen);
 let box=$('appTour');if(!box){box=document.createElement('aside');box.id='appTour';box.setAttribute('aria-labelledby','tourTitle');document.body.append(box)}
 box.innerHTML=`<small>${tourIndex+1} / ${tourSteps.length}</small><h2 id="tourTitle" tabindex="-1">${title}</h2><p>${text}</p><div class="tour-actions"><button type="button" class="secondary" data-tour="exit">Пропустить</button>${tourIndex?'<button type="button" class="secondary" data-tour="back">Назад</button>':''}<button type="button" data-tour="next">${tourIndex===tourSteps.length-1?'Готово':'Далее'}</button></div>`;
 box.onclick=e=>{const action=e.target.closest('[data-tour]')?.dataset.tour;if(!action)return;if(action==='exit'||(action==='next'&&tourIndex===tourSteps.length-1)){endTour();return}tourIndex+=action==='back'?-1:1;paintTour()};
 box.querySelector('h2').focus({preventScroll:true});
}
document.addEventListener('click',e=>{if(e.target.closest('#restartTour'))startTour()});
