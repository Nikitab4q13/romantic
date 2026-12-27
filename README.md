

## Публикация на GitHub Pages

Проект настроен на относительные пути и содержит workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), который собирает и публикует сайт при push в ветку `main`.

1. Создай пустой GitHub-репозиторий и добавь в него файлы проекта.
2. Отправь коммит в ветку `main`.
3. В настройках репозитория открой **Settings → Pages** и выбери **GitHub Actions** как источник публикации.
4. Дождись завершения workflow **Build and deploy to GitHub Pages**. Ссылка появится в настройках Pages и в окружении `github-pages` у Actions.

Фотографии и тексты воспоминаний уже добавлены в проект. После отправки коммита в `main` GitHub Actions соберёт и опубликует сайт.
