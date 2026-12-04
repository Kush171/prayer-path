// Interface labels only. User-authored content is kept separate from this dictionary.
const languageOptions={ru:['Русский','Российский флаг','<path fill="#fff" d="M0 0h30v20H0z"/><path fill="#2459ab" d="M0 7h30v7H0z"/><path fill="#d52b1e" d="M0 14h30v6H0z"/>'],en:['English','British flag','<path fill="#15356b" d="M0 0h30v20H0z"/><path stroke="#fff" stroke-width="4" d="m0 0 30 20M30 0 0 20"/><path stroke="#c8102e" stroke-width="1.7" d="m0 0 30 20M30 0 0 20"/><path stroke="#fff" stroke-width="7" d="M15 0v20M0 10h30"/><path stroke="#c8102e" stroke-width="4" d="M15 0v20M0 10h30"/>'],az:['Azərbaycanca','Azərbaycan bayrağı','<path fill="#00b5e2" d="M0 0h30v7H0z"/><path fill="#ef3340" d="M0 7h30v7H0z"/><path fill="#509e2f" d="M0 14h30v6H0z"/><circle cx="14" cy="10.5" r="3" fill="#fff"/><circle cx="15" cy="10.5" r="2.4" fill="#ef3340"/><path fill="#fff" d="m18 8.5.4 1.2 1.1-.5-.5 1.1 1.2.4-1.2.4.5 1.1-1.1-.5-.4 1.2-.4-1.2-1.1.5.5-1.1-1.2-.4 1.2-.4-.5-1.1 1.1.5z"/>']};
const uiLanguage=()=>{const v=localStorage.getItem('pp-interface-lang');return Object.hasOwn(languageOptions,v)?v:'ru'};
const labels=new Map(`
Молитвенный путь|Prayer Path|Dua yolu
Главная|Home|Ana səhifə
Молитвы|Prayers|Dualar
Друзья|Friends|Dostlar
Профиль|Profile|Profil
Мой профиль|My profile|Profilim
Мой аккаунт|My account|Hesabım
Личный кабинет|Sign in|Giriş
Электронная почта|Email address|E-poçt ünvanı
Пароль|Password|Şifrə
Пароль (от 8 символов)|Password (at least 8 characters)|Şifrə (ən azı 8 simvol)
Повторите пароль|Confirm password|Şifrəni təkrarlayın
Показать пароль|Show password|Şifrəni göstər
Скрыть пароль|Hide password|Şifrəni gizlət
Войти|Sign in|Daxil ol
Войти через Google|Sign in with Google|Google ilə daxil ol
Создать аккаунт|Create an account|Hesab yarat
Забыли пароль?|Forgot password?|Şifrəni unutmusunuz?
Регистрация|Create an account|Qeydiyyat
Зарегистрироваться|Sign up|Qeydiyyatdan keç
Подтвердите почту|Verify your email|E-poçtunuzu təsdiqləyin
Отправить письмо повторно|Resend verification email|Təsdiq məktubunu yenidən göndər
Перейти ко входу|Go to sign in|Girişə keç
Имя|First name|Ad
Фамилия|Last name|Soyad
Настройки приложения|App settings|Tətbiq ayarları
Настройки|Settings|Ayarlar
Уведомления|Notifications|Bildirişlər
Обратная связь|Contact the developer|Tərtibatçı ilə əlaqə
Написать разработчику|Write to the developer|Tərtibatçıya yaz
Мои обращения|My requests|Müraciətlərim
Обращения пользователей|User requests|İstifadəçi müraciətləri
Пока нет обращений.|No requests yet.|Hələ müraciət yoxdur.
Тема|Subject|Mövzu
Сообщение|Message|Mesaj
Ответ|Reply|Cavab
Отправить|Send|Göndər
Отправить ответ|Send reply|Cavabı göndər
Редактировать профиль|Edit profile|Profili redaktə et
Редактирование профиля|Edit profile|Profili redaktə et
Изменить фото|Change photo|Şəkli dəyiş
Удалить фото|Remove photo|Şəkli sil
Никнейм для поиска|Searchable username|Axtarış üçün istifadəçi adı
Выйти из аккаунта|Sign out|Hesabdan çıx
Доброе утро!|Good morning!|Sabahınız xeyir!
Добрый день!|Good afternoon!|Günortanız xeyir!
Добрый вечер!|Good evening!|Axşamınız xeyir!
Время быть с Богом|Time to be with God|Allahla birlikdə olmaq vaxtıdır
в молитве.|in prayer.|dua edərək.
Время молитвы|Prayer time|Dua vaxtı
Начните общение с Богом|Begin your time with God|Allahla söhbətə başlayın
Молитвы по темам|Prayer topics|Dua mövzuları
Все категории|All categories|Bütün kateqoriyalar
Мои молитвы|My prayers|Dualarım
Отвеченные молитвы|Answered prayers|Cavablandırılmış dualar
Вспоминайте Божьи благословения|Remember God’s blessings|Allahın nemətlərini xatırlayın
Добавить молитву|Add a prayer|Dua əlavə et
＋ Добавить молитву|＋ Add a prayer|＋ Dua əlavə et
＋ Добавить благодарность|＋ Add a thanksgiving|＋ Şükür qeydi əlavə et
Новая запись|New entry|Yeni qeyd
Новая молитва|New prayer|Yeni dua
Новая благодарность|New thanksgiving|Yeni şükür qeydi
Благодарности Богу|Thanksgiving to God|Allaha şükür
Молитвы друзей|Friends’ prayers|Dostların duaları
Записи, которыми с вами поделились|Prayers shared with you|Sizinlə paylaşılan dualar
Войдите, чтобы увидеть молитвы, которыми с вами поделились.|Sign in to see prayers shared with you.|Sizinlə paylaşılan duaları görmək üçün daxil olun.
Архив|Archive|Arxiv
Архив молитв|Prayer archive|Dua arxivi
Поиск по записям|Search entries|Qeydlərdə axtar
Пока нет записей.|No entries yet.|Hələ qeyd yoxdur.
Название|Title|Başlıq
Молитвенная просьба|Prayer request|Dua xahişi
Категория|Category|Kateqoriya
Библейское обетование|Bible promise|Müqəddəs Kitab vədi
Сохранить|Save|Yadda saxla
Отмена|Cancel|Ləğv et
Подтвердить|Confirm|Təsdiqlə
Назад|Back|Geri
Далее|Next|Növbəti
Завершить|Finish|Bitir
← На главную|← Home|← Ana səhifə
← В профиль|← Back to profile|← Profilə qayıt
← Настройки|← Settings|← Ayarlar
← К обращениям|← Back to requests|← Müraciətlərə qayıt
Редактирование|Edit entry|Qeydi redaktə et
Редактировать|Edit|Redaktə et
В архив|Archive|Arxivləşdir
Восстановить|Restore|Bərpa et
Удалить|Delete|Sil
Добавить ответ|Add an answer|Cavab əlavə et
Изменить ответ|Edit answer|Cavabı redaktə et
Продолжаю молиться|Still praying|Dua etməyə davam edirəm
В молитве|Praying|Dua edilir
Частично отвечена|Partly answered|Qismən cavablandırılıb
Отвечена|Answered|Cavablandırılıb
История молитвы|Prayer history|Dua tarixçəsi
Я помолился|I prayed|Dua etdim
✓ Сегодня я помолился|✓ I prayed today|✓ Bu gün dua etdim
Отменить отметку|Undo check-in|İşarəni ləğv et
Пока нет отметок.|No check-ins yet.|Hələ qeyd yoxdur.
Молитвы на сегодня|Prayers for today|Bugünkü dualar
Открыть мои молитвы|Open my prayers|Dualarımı aç
Оформление|Appearance|Görünüş
Как на устройстве|Follow device settings|Cihaz ayarına uyğun
Светлая|Light|Açıq
Тёмная|Dark|Tünd
Светлая тема|Light theme|Açıq mövzu
Тёмная тема|Dark theme|Tünd mövzu
Палитра|Palette|Rəng palitrası
Фон|Background|Fon
Интенсивность фона|Background intensity|Fonun intensivliyi
Без рисунка|No illustration|Şəkilsiz
Размер текста:|Text size:|Mətn ölçüsü:
Темы и категории|Topics and categories|Mövzular və kateqoriyalar
Настроить темы|Manage topics|Mövzuları idarə et
Новая тема|New topic|Yeni mövzu
Добавить|Add|Əlavə et
Скрыть|Hide|Gizlət
Вернуть|Show again|Yenidən göstər
Сбросить темы к исходным|Reset default topics|Standart mövzuları bərpa et
Оставить молитвы|Keep prayers|Duaları saxla
Удалить молитвы|Delete prayers|Duaları sil
Напоминания о молитве|Prayer reminders|Dua xatırlatmaları
Время|Time|Vaxt
Убрать|Remove|Sil
Нет напоминаний|No reminders|Xatırlatma yoxdur
Начать|Start|Başla
Закрыть|Close|Bağla
Синхронизировать сейчас|Sync now|İndi sinxronlaşdır
Друзья и заявки|Friends and requests|Dostlar və sorğular
Найти человека|Find someone|İstifadəçi tap
Имя, фамилия или никнейм|First name, last name or username|Ad, soyad və ya istifadəçi adı
Найти|Search|Axtar
Добавить в друзья|Add friend|Dost əlavə et
Друг|Friend|Dost
Входящая заявка|Incoming request|Gələn sorğu
Заявка отправлена|Request sent|Sorğu göndərildi
Принять|Accept|Qəbul et
Отклонить|Decline|Rədd et
Удалить из друзей|Remove friend|Dostluqdan sil
Отменить заявку|Cancel request|Sorğunu ləğv et
Доступ к молитвам|Prayer access|Dualara giriş
Открыть все мои молитвы|Share all my prayers|Bütün dualarımı paylaş
Открыть отдельные молитвы|Share selected prayers|Seçilmiş duaları paylaş
Текущие молитвы|Current prayers|Cari dualar
Повторить|Try again|Yenidən cəhd et
Разрешить автоматический перевод открытых молитв|Allow automatic translation of shared prayers|Paylaşılmış duaların avtomatik tərcüməsinə icazə ver
Онлайн-перевод передаёт выбранный текст сервису Google Cloud Translation. Личные молитвы, которыми вы не поделились, не передаются.|Online translation sends shared text to Google Cloud Translation. Unshared prayers are not sent.|Onlayn tərcümə paylaşılmış mətni Google Cloud Translation xidmətinə göndərir. Paylaşılmamış dualar göndərilmir.
Машинный перевод|Machine translation|Maşın tərcüməsi
Показать оригинал|Show original|Orijinalı göstər
Синодальный перевод|Editorial rendering of the excerpt|Parçanın izahlı tərcüməsi
`.trim().split('\n').map(line=>{const [r,e,a]=line.split('|');return [r,{en:e,az:a}]}));
function uiText(text,lang=uiLanguage()){return lang==='ru'?text:labels.get(text)?.[lang]||(typeof localizedBible==='function'&&localizedBible(text)!==text?localizedBible(text):translatePattern(text,lang))}
function languageControl(){return `<details id="languageMenu"><summary aria-label="Language / Dil / Язык"><span id="languageFlag"></span><span id="languageCode"></span></summary><div class="language-options">${Object.entries(languageOptions).map(([code,[name,,svg]])=>`<button type="button" data-lang="${code}" lang="${code}"><svg viewBox="0 0 30 20" aria-hidden="true">${svg}</svg><span>${name}</span></button>`).join('')}</div></details>`}
const originals=new WeakMap();
function translateInterface(root=document.body){const lang=uiLanguage();document.documentElement.lang=lang;document.title=uiText('Молитвенный путь',lang);const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);while(walker.nextNode()){const n=walker.currentNode;if(n.parentElement?.closest('script,style,[data-user-text],#languageMenu'))continue;const last=originals.get(n);const source=last&&n.data===last.output?last.source:n.data;const key=source.trim();if(!key)continue;const next=uiText(key,lang);const output=source.replace(key,()=>next);originals.set(n,{source,output});if(n.data!==output)n.data=output}for(const node of root.querySelectorAll('[placeholder],[aria-label]'))for(const attr of ['placeholder','aria-label']){if(!node.hasAttribute(attr)||node.closest('#languageMenu'))continue;const current=node.getAttribute(attr),key=`localize${attr==='placeholder'?'Placeholder':'Label'}`;if(!node.dataset[key]||current!==uiText(node.dataset[key],lang)&&!['ru','en','az'].some(l=>uiText(node.dataset[key],l)===current))node.dataset[key]=current;const t=uiText(node.dataset[key],lang);if(t!==current)node.setAttribute(attr,t)}}
function startLocalization(){const tools=document.querySelector('.header-tools');tools.insertAdjacentHTML('afterbegin',languageControl());function updateFlag(){const l=uiLanguage();$('languageFlag').innerHTML=`<svg viewBox="0 0 30 20" aria-hidden="true">${languageOptions[l][2]}</svg>`;$('languageCode').textContent=l.toUpperCase();for(const b of tools.querySelectorAll('[data-lang]'))b.setAttribute('aria-pressed',b.dataset.lang===l)}updateFlag();let pending=false;const observer=new MutationObserver(()=>{if(pending)return;pending=true;queueMicrotask(()=>{pending=false;translateInterface()})});observer.observe(document.body,{subtree:true,childList:true,characterData:true});tools.addEventListener('click',e=>{const b=e.target.closest('[data-lang]');if(!b)return;localStorage.setItem('pp-interface-lang',b.dataset.lang);$('languageMenu').open=false;updateFlag();translateInterface();if(page==='friend-prayers')go(page)});translateInterface()}
function addLabels(rows){for(const line of rows.trim().split('\n')){const [r,en,az]=line.split('|');labels.set(r,{en,az})}}
addLabels(`
Мой духовный рост|My spiritual growth|Ruhani inkişafım
Прославление Бога|Praise to God|Allaha həmd
Семья|Family|Ailə
Близкие и друзья|Loved ones and friends|Yaxınlar və dostlar
Здоровье|Health|Sağlamlıq
Учёба и работа|Study and work|Təhsil və iş
Церковь|Church|Kilsə
Миссионерское служение|Mission work|Misyoner xidməti
Другие нужды|Other needs|Digər ehtiyaclar
Без категории|Uncategorized|Kateqoriyasız
Войдите в аккаунт, чтобы найти друзей.|Sign in to find friends.|Dost tapmaq üçün hesabınıza daxil olun.
Дневник работает и без регистрации. Войдите для синхронизации и общения с друзьями.|You can use the journal without an account. Sign in to sync and connect with friends.|Gündəlik qeydiyyatsız da işləyir. Sinxronlaşdırmaq və dostlarla əlaqə saxlamaq üçün daxil olun.
Выберите, как выглядит приложение.|Choose how the app looks.|Tətbiqin görünüşünü seçin.
Автоматически менять светлую и тёмную тему|Switch automatically between light and dark|Açıq və tünd mövzunu avtomatik dəyiş
Мятная|Mint|Nanə
Тёплая|Warm|İlıq
Небесная|Sky|Səma
Лесная|Forest|Meşə
Ночная|Night|Gecə
Графитовая|Graphite|Qrafit
Лесная крона|Forest canopy|Meşə örtüyü
Золотые ветви|Golden branches|Qızılı budaqlar
Сумеречный лес|Twilight forest|Alatoran meşə
Утренний сад|Morning garden|Səhər bağı
Мятные холмы|Mint hills|Nanə rəngli təpələr
Льняная бумага|Linen paper|Kətan kağızı
Скрытая тема исчезнет из списка тем и из выбора для новых молитв. Существующие записи останутся в «Моих молитвах» со своей категорией. Тему можно вернуть в любой момент.|A hidden topic is removed from the topic list and the new-prayer form. Existing prayers keep their category. You can restore the topic at any time.|Gizlədilən mövzu siyahıdan və yeni dua formasından çıxarılır. Mövcud dualar kateqoriyasını saxlayır. Mövzunu istənilən vaxt qaytara bilərsiniz.
Раздел благодарностей|Thanksgiving section|Şükür bölməsi
Добавьте удобное время для ежедневной молитвы. Напоминания появляются, пока приложение открыто.|Choose a time for daily prayer. Reminders appear while the app is open.|Gündəlik dua üçün uyğun vaxt seçin. Xatırlatmalar tətbiq açıq olduqda göstərilir.
Войдите, чтобы написать разработчику и получить ответ здесь же.|Sign in to write to the developer and read the reply here.|Tərtibatçıya yazmaq və cavabı burada oxumaq üçün daxil olun.
Онлайн-перевод пока не подключён.|Online translation is not set up yet.|Onlayn tərcümə hələ qoşulmayıb.
Перевод молитв|Prayer translation|Duaların tərcüməsi
Показать перевод|Show translation|Tərcüməni göstər
Автоматический перевод разрешён.|Automatic translation is enabled.|Avtomatik tərcüməyə icazə verildi.
Автоматический перевод выключен.|Automatic translation is off.|Avtomatik tərcümə söndürüldü.
Не удалось сохранить настройку.|Could not save the setting.|Ayarı saxlamaq mümkün olmadı.
Сохранение…|Saving…|Saxlanılır…
Загрузка…|Loading…|Yüklənir…
Загрузка обращений…|Loading requests…|Müraciətlər yüklənir…
Друзья пока не поделились молитвами.|No prayers have been shared with you yet.|Hələ sizinlə dua paylaşılmayıb.
Срочная просьба|Urgent request|Təcili xahiş
Ответ:|Answer:|Cavab:
Свидетельство:|Testimony:|Şəhadət:
Включая отвеченные. Чтобы исключить их, снимите отдельные галочки.|Includes answered prayers. Uncheck individual prayers to exclude them.|Cavablandırılmış dualar da daxildir. Çıxarmaq üçün ayrı-ayrı işarələri götürün.
Ими можно не делиться. Открывайте их, если хотите поделиться свидетельством.|You can leave these private. Share them if you want to share a testimony.|Bunları məxfi saxlaya bilərsiniz. Şəhadətinizi bölüşmək istəsəniz, paylaşın.
Сначала добавьте молитву.|Add a prayer first.|Əvvəlcə dua əlavə edin.
Пока нет заявок и друзей.|No friends or requests yet.|Hələ dost və ya sorğu yoxdur.
Никого не найдено.|No one found.|Heç kim tapılmadı.
Поиск…|Searching…|Axtarılır…
Доступ обновлён.|Access updated.|Giriş yeniləndi.
Сохраняем доступ…|Saving access…|Giriş saxlanılır…
Вас можно найти в молитвенном круге.|Others can find you in the prayer circle.|Başqaları sizi dua çevrəsində tapa bilərlər.
Поиск вашего профиля отключён.|Your profile is hidden from search.|Profiliniz axtarışda gizlədilib.
Разрешить находить меня и отправлять запрос дружбы|Let others find me and send friend requests|Məni tapmağa və dostluq sorğusu göndərməyə icazə ver
Укажите электронную почту аккаунта, чтобы получить ссылку для сброса пароля.|Enter your account email to receive a password reset link.|Şifrəni sıfırlama keçidi almaq üçün hesabın e-poçt ünvanını daxil edin.
Отправляем запрос…|Sending your request…|Sorğu göndərilir…
Если аккаунт с этой почтой существует, на неё придёт ссылка для сброса пароля. Проверьте также папку «Спам».|If an account exists for this address, you will receive a reset link. Check your spam folder too.|Bu ünvanla hesab varsa, şifrəni sıfırlama keçidi göndəriləcək. Spam qovluğunu da yoxlayın.
Расскажите, что случилось или что стоит улучшить. Не указывайте пароли и личные сведения из молитв.|Describe what happened or what could improve. Do not include passwords or private prayer details.|Nə baş verdiyini və ya nəyi yaxşılaşdırmaq istədiyinizi yazın. Şifrə və dualardakı şəxsi məlumatları qeyd etməyin.
Например: не открывается молитва|For example: a prayer won’t open|Məsələn: dua açılmır
Опишите вопрос или предложение|Describe your question or suggestion|Sualınızı və ya təklifinizi yazın
Напишите ответ|Write a reply|Cavab yazın
Разработчик|Developer|Tərtibatçı
Пользователь|User|İstifadəçi
Вы|You|Siz
Удалить молитву?|Delete this prayer?|Bu dua silinsin?
Выйти из аккаунта?|Sign out?|Hesabdan çıxılsın?
Версия 1.1 — палитры и автоматическая синхронизация.|Version 1.1 — palettes and automatic sync.|Versiya 1.1 — palitralar və avtomatik sinxronlaşdırma.
«Будьте постоянны в молитве, бодрствуя в ней с благодарением.»|“Continue steadfastly in prayer, being watchful in it with thanksgiving.”|«Şükür edərək və ayıq qalaraq duada davamlı olun.»
Колоссянам 4:2|Colossians 4:2|Koloslulara 4:2
Приготовление сердца|Preparing the heart|Qəlbi hazırlamaq
Исповедание|Confession|Etiraf
Духовный рост|Spiritual growth|Ruhani inkişaf
Ходатайство|Intercession|Vəsatət duası
Личные просьбы|Personal requests|Şəxsi xahişlər
Благодарение|Thanksgiving|Şükür
Остановка|A moment of stillness|Sakit bir an
Хвала|Praise|Həmd
Прощение|Forgiveness|Bağışlama
Доверие|Trust|Etibar
Молитва за ближних|Praying for others|Yaxınlar üçün dua
Заботы дня|Daily concerns|Günün qayğıları
Встреча с Богом|Meeting with God|Allahla görüş
Хвала Творцу|Praise to the Creator|Yaradana həmd
Честная молитва|An honest prayer|Səmimi dua
Молитва о мире|A prayer for peace|Sülh üçün dua
Молитва за церковь|Praying for the church|Kilsə üçün dua
Нужды дня|Today’s needs|Günün ehtiyacları
Отложите дела и попросите Бога обновить ваше сердце.|Set your tasks aside and ask God to renew your heart.|İşlərinizi kənara qoyun və Allahdan qəlbinizi yeniləməsini istəyin.
Вспомните, за что вы хотите прославить Бога сегодня.|Think of something for which you want to praise God today.|Bu gün Allaha nəyə görə həmd etmək istədiyinizi düşünün.
Назовите перед Богом то, что беспокоит совесть.|Name before God what troubles your conscience.|Vicdanınızı narahat edən məsələni Allaha söyləyin.
Попросите мудрости для решения, которое предстоит принять.|Ask for wisdom for a decision you need to make.|Verəcəyiniz qərar üçün hikmət diləyin.
Помолитесь по имени о близком человеке.|Pray for someone close to you by name.|Yaxın olduğunuz bir insan üçün adını çəkərək dua edin.
Откройте Богу свои нужды без спешки.|Take your time to tell God what you need.|Tələsmədən ehtiyaclarınızı Allaha söyləyin.
Вспомните одну конкретную радость и поблагодарите за неё.|Remember one particular joy and give thanks for it.|Sizə sevinc gətirən bir hadisəni xatırlayın və şükür edin.
Побудьте немного в тишине, прежде чем начать говорить.|Spend a little time in silence before you begin speaking.|Danışmağa başlamazdan əvvəl bir az sükutda qalın.
Поблагодарите Бога за то, Кто Он, не только за Его дары.|Thank God for who He is, not only for His gifts.|Yalnız bəxşişlərinə görə deyil, kim olduğuna görə də Allaha şükür edin.
Попросите Божьей помощи простить того, кого трудно простить.|Ask God to help you forgive someone you find hard to forgive.|Bağışlamaqda çətinlik çəkdiyiniz insanı bağışlamaq üçün Allahdan kömək istəyin.
Назовите то, в чём сегодня хотите довериться Богу.|Name one thing you want to entrust to God today.|Bu gün Allaha etibar etmək istədiyiniz bir məsələni söyləyin.
Вспомните того, кто сейчас несёт тяжёлую ношу.|Think of someone who is carrying a heavy burden.|Hazırda ağır yük daşıyan bir insanı düşünün.
Передайте Богу одну тревогу, которую носите в себе.|Hand over to God one worry you have been carrying.|İçinizdə daşıdığınız bir narahatlığı Allaha həvalə edin.
Вспомните тихое добро, которое легко было не заметить.|Remember a small kindness you might have overlooked.|Gözdən qaça bilən kiçik bir yaxşılığı xatırlayın.
Начните с простой молитвы о внимании к Божьему Слову.|Begin with a simple prayer for attentiveness to God’s Word.|Allahın Kəlamına diqqət yetirmək üçün sadə dua ilə başlayın.
Посмотрите вокруг и назовите то, что восхищает вас в Божьем творении.|Look around and name something you admire in God’s creation.|Ətrafınıza baxın və Allahın yaratdıqlarında sizi heyran edən bir şeyi söyləyin.
Попросите Бога показать, что в вашей жизни нуждается в переменах.|Ask God to show what needs to change in your life.|Həyatınızda nəyin dəyişməli olduğunu Allahdan göstərməsini istəyin.
Вспомните ситуацию, в которой хотите принять Христов мир.|Think of a situation in which you want to receive Christ’s peace.|Məsihin sülhünü qəbul etmək istədiyiniz bir vəziyyəti xatırlayın.
Помолитесь о единстве и ободрении вашей общины.|Pray for unity and encouragement in your congregation.|Cəmiyyətinizin birliyi və ruhlanması üçün dua edin.
Расскажите Богу о том, в чём вам нужна помощь именно сегодня.|Tell God what you need help with today.|Bu gün nədə köməyə ehtiyacınız olduğunu Allaha söyləyin.
Поблагодарите Бога за человека, который поддержал вас.|Thank God for someone who has supported you.|Sizə dəstək olan insana görə Allaha şükür edin.
`);
function translatePattern(text,lang){const en=lang==='en';let m;if((m=text.match(/^(\d+) (записей|просьб)$/)))return `${m[1]} ${en?(m[2]==='записей'?(m[1]==='1'?'entry':'entries'):(m[1]==='1'?'request':'requests')):(m[2]==='записей'?'qeyd':'xahiş')}`;if((m=text.match(/^Шаг (\d+) из (\d+)$/)))return en?`Step ${m[1]} of ${m[2]}`:`Addım ${m[1]} / ${m[2]}`;if((m=text.match(/^Читать: (.+)$/))){const books={'Псалом':['Psalm','Zəbur'],'1 Иоанна':['1 John','1 Yəhya'],'Иакова':['James','Yaqub'],'1 Тимофею':['1 Timothy','1 Timoteyə'],'Филиппийцам':['Philippians','Filipililərə'],'1 Фессалоникийцам':['1 Thessalonians','1 Saloniklilərə'],'Матфея':['Matthew','Matta'],'Притчи':['Proverbs','Süleymanın məsəlləri'],'Галатам':['Galatians','Qalatiyalılara'],'1 Петра':['1 Peter','1 Peter'],'Иоанна':['John','Yəhya']};let ref=m[1];for(const [book,names] of Object.entries(books))if(ref.startsWith(book+' ')){ref=names[en?0:1]+ref.slice(book.length);break}return (en?'Read: ':'Oxu: ')+ref}if((m=text.match(/^Дней в молитве: (\d+)$/)))return en?`Days in prayer: ${m[1]}`:`Dua günləri: ${m[1]}`;if((m=text.match(/^Отвечена (\d\d-\d\d-\d{4})$/)))return (en?'Answered ':'Cavablandırılıb: ')+m[1];return text}
addLabels(`
Мои друзья|My friends|Dostlarım
Поиск по друзьям|Search friends|Dostlar arasında axtar
Глобальный поиск|Global search|Qlobal axtarış
Заявки в друзья|Friend requests|Dostluq sorğuları
Нет заявок.|No requests.|Sorğu yoxdur.
Друзья не найдены.|No friends found.|Dost tapılmadı.
Пока нет друзей.|No friends yet.|Hələ dost yoxdur.
Удалить этого друга?|Remove this friend?|Bu dost silinsin?
Поделиться с друзьями|Share with friends|Dostlarla paylaş
Не удалось загрузить друзей.|Could not load friends.|Dostları yükləmək mümkün olmadı.
Не удалось сохранить доступ.|Could not save access.|Giriş icazəsini saxlamaq mümkün olmadı.
Сначала синхронизируйте новые молитвы|Sync new prayers first|Əvvəlcə yeni duaları sinxronlaşdırın
Нужно обновить базу Supabase перед изменением доступа.|Update the Supabase database before changing access.|Giriş icazəsini dəyişməzdən əvvəl Supabase bazasını yeniləyin.
`);
addLabels(`
↑ Выше|↑ Move up|↑ Yuxarı
↓ Ниже|↓ Move down|↓ Aşağı
Сначала новые|Newest first|Əvvəlcə yenilər
`);
addLabels(`Скачать APK для Android|Download Android APK|Android APK-nı endir`);
addLabels(`
Дневник благодарностей|Gratitude journal|Şükür gündəliyi
Запишите, за что вы благодарны Богу|Write down what you thank God for|Allaha nəyə görə şükür etdiyinizi yazın
Запишите, за что вы благодарны Богу сегодня.|Write down what you thank God for today.|Bu gün Allaha nəyə görə şükür etdiyinizi yazın.
Личный дневник · друзья не видят эти записи|Private journal · your friends cannot see these entries|Şəxsi gündəlik · bu qeydləri dostlar görmür
＋ Записать благодарность|＋ Add a gratitude entry|＋ Şükür qeydi əlavə et
Начните с одной благодарности. Даже небольшой.|Start with one thing you’re grateful for, however small.|Kiçik olsa da, şükür etdiyiniz bir şeylə başlayın.
Редактирование благодарности|Edit gratitude entry|Şükür qeydini redaktə et
Название (необязательно)|Title (optional)|Başlıq (istəyə bağlı)
За что вы благодарны Богу?|What do you thank God for?|Allaha nəyə görə şükür edirsiniz?
`);
addLabels(`
Сортировка|Sort|Sıralama
Сначала старые|Oldest first|Əvvəlcə köhnələr
Вручную|Manual|Əllə
`);
addLabels(`
Удалить обращение|Delete request|Müraciəti sil
Удалить обращение и все ответы? Переписка исчезнет у обеих сторон.|Delete this request and all replies? The conversation will disappear for both sides.|Müraciət və bütün cavablar silinsin? Yazışma hər iki tərəf üçün silinəcək.
Для удаления обращений нужно обновить базу Supabase.|Update the Supabase database to delete requests.|Müraciətləri silmək üçün Supabase bazasını yeniləyin.
Не удалось удалить обращение.|Could not delete the request.|Müraciəti silmək mümkün olmadı.
`);
addLabels(`
Обращение и ответы будут удалены у обеих сторон.|The request and replies will be deleted for both sides.|Müraciət və cavablar hər iki tərəf üçün silinəcək.
Синхронизация|Sync|Sinxronizasiya
Синхронизировать в облако?|Sync to the cloud?|Buludla sinxronlaşdırılsın?
Синхронизировать|Sync|Sinxronlaşdır
`);
addLabels(`
Нет связи с сервером. Проверьте интернет и попробуйте снова.|Could not reach the server. Check your connection and try again.|Serverlə əlaqə yoxdur. İnternet bağlantısını yoxlayıb yenidən cəhd edin.
Неверная почта или пароль. Попробуйте снова.|Incorrect email or password. Try again.|E-poçt ünvanı və ya şifrə yanlışdır. Yenidən cəhd edin.
Не удалось выполнить действие. Попробуйте снова.|Could not complete the action. Try again.|Əməliyyatı tamamlamaq mümkün olmadı. Yenidən cəhd edin.
Не удалось сохранить данные на устройстве.|Could not save data on this device.|Məlumatları bu cihazda saxlamaq mümkün olmadı.
`);
addLabels(`
Входящие уведомления|Notifications inbox|Bildirişlər
Войдите, чтобы увидеть уведомления.|Sign in to view notifications.|Bildirişləri görmək üçün daxil olun.
Новая заявка в друзья|New friend request|Yeni dostluq sorğusu
Вашу заявку в друзья приняли|Your friend request was accepted|Dostluq sorğunuz qəbul edildi
Друг поделился молитвой|A friend shared a prayer|Dostunuz dua paylaşdı
Прочитать все|Mark all as read|Hamısını oxunmuş et
Пока нет уведомлений.|No notifications yet.|Hələ bildiriş yoxdur.
Не удалось загрузить уведомления.|Could not load notifications.|Bildirişləri yükləmək mümkün olmadı.
Пользователи приложения|App users|Tətbiq istifadəçiləri
Почта не подтверждена|Email not verified|E-poçt təsdiqlənməyib
Показать ещё|Show more|Daha çox göstər
Пока нет аккаунтов.|No accounts yet.|Hələ hesab yoxdur.
Список пользователей недоступен.|The user directory is unavailable.|İstifadəçi siyahısı əlçatan deyil.
`);
addLabels(`
Открыть другу|Share with a friend|Dosta aç
Открыть молитву друзьям|Share this prayer with friends|Duanı dostlara aç
`);
addLabels(`
Включить уведомления?|Enable notifications?|Bildirişlər aktiv edilsin?
Узнавайте о заявках в друзья и открытых вам молитвах, даже когда приложение закрыто.|Get updates about friend requests and shared prayers even when the app is closed.|Tətbiq bağlı olsa belə dostluq sorğuları və paylaşılan dualar barədə xəbər alın.
Узнавайте о заявках в друзья и открытых вам молитвах, пока сайт открыт.|Get updates about friend requests and shared prayers while the site is open.|Sayt açıq olduqda dostluq sorğuları və paylaşılan dualar barədə xəbər alın.
Не сейчас|Not now|İndi yox
Включить|Enable|Aktiv et
Включить уведомления браузера|Enable browser notifications|Brauzer bildirişlərini aktiv et
Отключить уведомления браузера|Disable browser notifications|Brauzer bildirişlərini söndür
Разрешите уведомления в настройках браузера.|Allow notifications in your browser settings.|Brauzer ayarlarında bildirişlərə icazə verin.
Не удалось включить уведомления браузера.|Could not enable browser notifications.|Brauzer bildirişlərini aktiv etmək mümkün olmadı.
Вам отправили заявку в друзья|You received a friend request|Sizə dostluq sorğusu göndərildi
Друг открыл вам доступ к молитве|A friend shared a prayer with you|Dostunuz sizinlə dua paylaşdı
`);
addLabels(`
Добро пожаловать!|Welcome!|Xoş gəlmisiniz!
Начнём с главной. Здесь собраны быстрые переходы к молитвам и личному дневнику.|Start on the home screen for quick access to prayers and your private journal.|Ana səhifədən başlayın: dualara və şəxsi gündəliyə buradan keçə bilərsiniz.
Здесь можно записать нужду. Нажмите на название записи, чтобы прочитать её, или на галочку, чтобы отметить молитву на сегодня.|Add a prayer request here. Tap its title to read it or the check mark to record that you prayed today.|Burada dua xahişi yaza bilərsiniz. Oxumaq üçün başlığa, bu gün dua etdiyinizi qeyd etmək üçün işarəyə toxunun.
Записывайте, за что вы благодарны Богу. Эти записи видны только вам.|Write what you thank God for. Only you can see these entries.|Allaha nəyə görə şükür etdiyinizi yazın. Bu qeydləri yalnız siz görə bilərsiniz.
Следуйте шагам молитвы и открывайте библейские отрывки прямо здесь.|Follow the prayer steps and read Bible passages here.|Dua addımlarını izləyin və Müqəddəs Kitab parçalarını burada oxuyun.
После входа можно найти друга и открыть ему только те молитвы, которыми вы хотите поделиться.|After signing in, find a friend and share only the prayers you choose.|Daxil olduqdan sonra dost tapın və yalnız seçdiyiniz duaları paylaşın.
Колокольчик хранит заявки в друзья и сообщения об открытых вам молитвах. Напоминания о молитве находятся в настройках.|The bell shows friend requests and shared prayers. Prayer reminders are in Settings.|Zəng dostluq sorğularını və paylaşılan duaları göstərir. Dua xatırlatmaları ayarlardadır.
Пропустить|Skip|Keç
Готово|Done|Hazırdır
Знакомство с приложением|App tour|Tətbiqlə tanışlıq
`);
addLabels(`
✓ Я помолился|✓ I prayed|✓ Dua etdim
За эту нужду помолились|Prayed for this request|Bu xahiş üçün dua edənlər
Не удалось сохранить отметку о молитве.|Could not save the prayer check-in.|Dua qeydi yadda saxlanılmadı.
`);
addLabels(`
Показаны сохранённые молитвы. Для обновления и отметок нужен интернет.|Showing saved prayers. Connect to update or check in.|Saxlanılmış dualar göstərilir. Yeniləmək və qeyd etmək üçün internet lazımdır.
Не удалось загрузить молитвы друзей. Подключитесь к интернету, чтобы загрузить их.|Could not load friends’ prayers. Connect to the internet to load them.|Dostların duaları yüklənmədi. Yükləmək üçün internetə qoşulun.
`);
