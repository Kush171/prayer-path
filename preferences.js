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
function applyAppearance(){const dark=darkNow(),mode=dark?'dark':'light';document.body.classList.toggle('dark',dark);document.body.dataset.art=artFor(mode);document.body.dataset.palette=dark?(['forest','midnight','graphite'].includes(data.darkPalette)?data.darkPalette:'forest'): (['mint','cream','sky'].includes(data.lightPalette)?data.lightPalette:'mint');document.body.style.setProperty('--branch-opacity',artStrength(mode)/100)}
const sunIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m0-14-1.5 1.5m-11 11L5 19"/></svg>';
const moonIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.6 8.6 0 1 0 20.5 15.5Z"/></svg>';
function appearanceControls(){return `<div class="appearance-top"><div><h2>Оформление</h2><p>Выберите, как выглядит приложение.</p></div><button type="button" id="appearanceToggle" aria-label="Переключить светлую и тёмную тему"><span class="theme-icons">${sunIcon}${moonIcon}</span><span id="activeTheme"></span></button></div><label class="device-theme"><span><strong>Как на устройстве</strong><small>Автоматически менять светлую и тёмную тему</small></span><input id="deviceTheme" type="checkbox" role="switch" ${themeMode()==='system'?'checked':''}></label><div class="appearance-options">${['light','dark'].map(m=>`<details class="appearance-group" ${m===(darkNow()?'dark':'light')?'open':''}><summary>${m==='light'?sunIcon:moonIcon}<strong>${m==='light'?'Светлая тема':'Тёмная тема'}</strong></summary><div class="appearance-body"><p>Палитра</p><div class="palette-grid">${paletteOptions(m)}</div><label for="art-${m}">Фон</label><select id="art-${m}" data-art-choice="${m}">${artChoices[m].map(([x,t])=>`<option value="${x}" ${artFor(m)===x?'selected':''}>${t}</option>`).join('')}</select><label for="strength-${m}">Интенсивность фона</label><input id="strength-${m}" data-art-strength="${m}" type="range" min="0" max="100" value="${artStrength(m)}"></div></details>`).join('')}</div>`}
function updateAppearanceLabel(){const b=$('appearanceToggle');if(b){const dark=darkNow();b.classList.toggle('is-dark',dark);$('activeTheme').textContent=dark?'Тёмная':'Светлая'}}
function changeTheme(mode){localStorage.setItem('pp-theme-mode',mode);applyAppearance();updateAppearanceLabel();const sw=$('deviceTheme');if(sw)sw.checked=mode==='system'}
function refreshDeviceTheme(){if(themeMode()==='system'){applyAppearance();updateAppearanceLabel()}}
deviceColors?.addEventListener?.('change',refreshDeviceTheme);
window.addEventListener('prayerpaththemechange',refreshDeviceTheme);
document.addEventListener('change',e=>{const a=e.target;if(a.id==='deviceTheme')changeTheme(a.checked?'system':darkNow()?'dark':'light');if(a.dataset.artChoice){localStorage.setItem('pp-art-'+a.dataset.artChoice,a.value);applyAppearance()}});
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
