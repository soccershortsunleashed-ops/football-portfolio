# 🚀 Публикация на GitHub

## Шаг 1: Установка Git

Если Git не установлен, скачайте и установите его:
- **Windows:** https://git-scm.com/download/win
- **Mac:** `brew install git`
- **Linux:** `sudo apt install git`

## Шаг 2: Настройка Git

```bash
# Настройте имя пользователя
git config --global user.name "Ваше Имя"

# Настройте email
git config --global user.email "your.email@example.com"
```

## Шаг 3: Создание репозитория на GitHub

1. Перейдите на https://github.com
2. Нажмите "New repository" (зеленая кнопка)
3. Введите название: `football-portfolio`
4. Выберите "Public" или "Private"
5. НЕ добавляйте README (у нас уже есть)
6. Нажмите "Create repository"

## Шаг 4: Инициализация локального репозитория

Откройте терминал в папке проекта и выполните:

```bash
# Инициализация Git
git init

# Добавление всех файлов
git add .

# Первый коммит
git commit -m "Initial commit: Football Portfolio v2.0"

# Переименование ветки в main
git branch -M main

# Добавление удаленного репозитория (замените YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/football-portfolio.git

# Отправка на GitHub
git push -u origin main
```

## Шаг 5: Проверка

После выполнения команд:
1. Перейдите на https://github.com/YOUR_USERNAME/football-portfolio
2. Убедитесь, что все файлы загружены
3. README.md должен отображаться на главной странице

## 📁 Структура репозитория

```
football-portfolio/
├── 📄 README.md              ✅ Главная документация
├── 📄 README-EN.md           ✅ Английская документация
├── 📄 ARCHITECTURE.md        ✅ Диаграммы архитектуры
├── 📄 LICENSE                ✅ MIT лицензия
├── 📄 .gitignore             ✅ Игнорируемые файлы
├── 🐍 start_server.py        ✅ Сервер
│
├── 📁 portfolio/             ✅ Основное приложение
│   ├── index.html            ✅ Русская версия
│   ├── index-en.html         ✅ Английская версия
│   ├── app.js                ✅ JS (русский)
│   ├── app-en.js             ✅ JS (английский)
│   ├── styles.css            ✅ Стили
│   ├── portfolio-data*.json  ✅ Данные
│   └── Видео/                ⚠️ Видео файлы (большие)
│
└── 📁 backups/               ⚠️ Бэкапы (опционально)
```

## ⚠️ Важные замечания

### Большие файлы (видео)
Если видео файлы слишком большие для GitHub (>100MB):

1. **Вариант 1:** Добавьте в `.gitignore`:
   ```
   portfolio/Видео/*.mp4
   ```

2. **Вариант 2:** Используйте Git LFS:
   ```bash
   git lfs install
   git lfs track "*.mp4"
   git add .gitattributes
   ```

### Бэкапы
Если не хотите включать бэкапы, добавьте в `.gitignore`:
```
backups/
```

## 🔄 Обновление репозитория

После внесения изменений:

```bash
# Добавить изменения
git add .

# Создать коммит
git commit -m "Описание изменений"

# Отправить на GitHub
git push
```

## 🌐 GitHub Pages (опционально)

Для публикации как веб-сайт:

1. Перейдите в Settings → Pages
2. Source: Deploy from a branch
3. Branch: main, folder: / (root)
4. Save

Сайт будет доступен по адресу:
`https://YOUR_USERNAME.github.io/football-portfolio/portfolio/`

---

## 📞 Поддержка

Если возникли проблемы:
1. Проверьте, что Git установлен: `git --version`
2. Проверьте настройки: `git config --list`
3. Убедитесь, что вы авторизованы на GitHub
