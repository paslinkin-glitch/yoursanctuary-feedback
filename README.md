# YOURSANCTUARY — опрос

GitHub Pages: Settings → Pages → Deploy from a branch → main → / (root) → Save.

Приём ответов отключён до настройки HTTPS endpoint в config.js. Endpoint должен принимать POST application/x-www-form-urlencoded (feeling, interest, return, missing, dislike), проверять значения и длину, сохранять ответы в закрытой таблице, ограничивать спам и возвращать JSON {"ok":true} только после записи. Настройте CORS для домена страницы. Не помещайте секреты в репозиторий. Проверьте реальную запись тестового ответа перед распространением ссылки.
