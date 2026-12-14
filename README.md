# Hacker News

**Демо:** https://hacker-news-rosy.vercel.app

Интерфейс для [Hacker News](https://news.ycombinator.com/) на React + TypeScript + Redux Toolkit. Данные берутся напрямую с фронтенда из [официального Hacker News API](https://github.com/HackerNews/API).

## Возможности

**Главная страница**
- 100 последних новостей, самые свежие сверху
- у каждой новости: название, рейтинг, автор и дата публикации
- переход на страницу новости по клику
- кнопка принудительного обновления списка

**Страница новости**
- ссылка на статью, заголовок, дата, автор и количество комментариев
- дерево комментариев: корневые загружаются сразу, вложенные — по клику на «Ответы»
- удалённые и скрытые модераторами комментарии помечаются, ветка ответов под ними сохраняется
- кнопка обновления комментариев и кнопка возврата к списку новостей

Переходы между страницами — без перезагрузки (React Router).

## Стек

- **React 19** + **TypeScript** (strict)
- **Redux Toolkit**: `createSlice`, `createAsyncThunk`, типизированные хуки
- **React Router v6**
- **Vite**

## Запуск

Нужен Node.js 20+ и npm.

```bash
git clone https://github.com/vikodiEnj/hacker-news.git
cd hacker-news
npm install
npm start
```

Приложение откроется на [http://localhost:3000](http://localhost:3000).

Другие команды:
- `npm run build` — проверка типов и продакшен-сборка в `dist/`
- `npm run preview` — локальный просмотр продакшен-сборки

## Структура

```
src/
  api/hnApi.ts           — запросы к HN API
  types/types.ts         — типы Story, StoryComment и состояний слайсов
  store/
    store.ts             — configureStore, RootState, AppDispatch
    storiesSlice.ts      — список из 100 новостей
    storySlice.ts        — одна новость по id
    commentsSlice.ts     — комментарии, нормализованные по id
  hooks/hooks.ts         — useAppSelector, useAppDispatch, createAppAsyncThunk
  pages/
    MainPage.tsx         — главная
    StoryPage.tsx        — страница новости
  components/
    StoryItem.tsx        — новость в списке
    CommentItem.tsx      — комментарий (рекурсивный)
  utils/formatDate.ts    — Unix-время HN (секунды) → локальная дата
```

## Как устроены данные

HN API не отдаёт список новостей одним запросом. Всё на сайте — новости и комментарии — это *item* с собственным id, и каждый загружается отдельно.

1. `GET /newstories.json` → массив id свежих новостей. Берутся первые 100.
2. `GET /item/{id}.json` для каждого id параллельно (`Promise.all`) → сами новости.
3. У новости поле `kids` — id корневых комментариев. У комментария `kids` — id ответов на него.

**Redux state:**

```
state
 ├─ stories   { stories: Story[], loading, error }        — главная
 ├─ story     { story: Story | null, loading, error }     — открытая новость
 └─ comments  { comments: Record<number, StoryComment>, loading, error }
```

**Комментарии** хранятся плоским объектом по id, а не вложенным деревом. Один thunk `fetchComments(ids)` загружает пачку комментариев и *добавляет* их в объект, не затирая уже загруженные.

- открыли новость → `fetchComments(story.kids)` — корневые комментарии;
- клик «Ответы» → `fetchComments(comment.kids)` — ответы на этот комментарий;
- «Обновить комментарии» → новость загружается заново, и при изменении `story` эффект повторно запрашивает её `kids`.

`CommentItem` рендерит сам себя для каждого ответа, достаёт детей из store по id из `kids`. Рекурсия заканчивается на комментариях без `kids`.

## Заметки

- **Текст комментариев** HN отдаёт в HTML (`<p>`, `<a>`, `<i>`, сущности вроде `&#x27;`), поэтому он рендерится через `dangerouslySetInnerHTML`. Это допустимо, потому что HN экранирует пользовательский ввод на своей стороне и пропускает только безопасные теги. Для HTML из недоверенного источника нужна санитизация (например, DOMPurify).
- **Время** в API — Unix-время в секундах, поэтому перед `new Date()` оно умножается на 1000.
- `/item/{id}.json` может вернуть `null`, если item удалён целиком. Такие элементы отфильтровываются.
- В dev-режиме `StrictMode` запускает эффекты дважды, поэтому в Network запросов вдвое больше. В продакшен-сборке этого нет.
