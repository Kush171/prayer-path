МОЛИТВЕННЫЙ ПУТЬ · 1.1.0

Сайт: https://kush171.github.io/prayer-path/
Android: GitHub Actions → Build Android APK → PrayerPath-1.1.0-APK → app-debug.apk.

УСТАНОВКА И ДАННЫЕ
Установите APK на Android 8.0 или новее. Новая версия обновляет код приложения и иконку; записи остаются в локальном хранилище WebView. При смене подписи APK Android может потребовать удалить прежнюю сборку: сначала экспортируйте JSON в профиле → настройках или убедитесь, что записи синхронизированы с аккаунтом. Веб-версия и APK используют отдельные локальные хранилища, но один облачный аккаунт Supabase. Для первого открытия APK нужен интернет, затем ранее загруженная оболочка и личные записи доступны автономно.

ФУНКЦИИ
Дневник молитв, категории, горящие нужды, отвеченные молитвы, ежедневные отметки, поиск, архив, пошаговое время молитвы, друзья и выборочно открытые им молитвы. Профиль редактируется по отдельной кнопке. Настройки доступны из профиля: светлая/тёмная тема, размер текста, экспорт и импорт JSON. После регистрации записи и настройки синхронизируются между устройствами при наличии сети.

GOOGLE AUTH
Код веб-входа и Android-перехода во внешний браузер подготовлен, но провайдер Google в Supabase ещё выключен. Пока не добавлены OAuth Client ID и Client Secret в Supabase Authentication → Providers → Google, приложение покажет понятное объяснение вместо входа. В Google Cloud создайте OAuth client типа Web application. В Authorized redirect URIs добавьте https://bepiawtbhzpmdslboduo.supabase.co/auth/v1/callback . В Supabase Authentication → URL Configuration добавьте redirect URL prayerpath://auth для APK и оставьте https://kush171.github.io/prayer-path/ для веб-версии. Включите Google и введите Client ID/Secret только в панели Supabase, не в исходном коде. Если Google Cloud настроен в режиме Testing, добавьте нужных пользователей в Test users либо завершите публикацию OAuth consent screen по инструкциям Google.

SUPABASE
Миграции migration-0.6.1.sql и migration-1.1.0.sql выполнены в проекте bepiawtbhzpmdslboduo. При развертывании другого проекта применяйте их последовательно. В исходниках находится только публичный publishable key, секретный service_role key не использовать.

СБОРКА APK
Исходники: android/. Автоматическая сборка: .github/workflows/android.yml. APK из Actions — debug сборка, её подпись не подходит для публикации в Google Play. Для распространения в магазине нужен отдельный release keystore и выпуск подписанной сборки.
