# React Posts Dashboard

Small React SPA that demonstrates typical CRUD-like UI patterns on top of a public posts API.  
The app is structured as a mini test project: list view, search & sort, pagination, routing, and a simple UI kit built on top of React.

## Features

- 📄 **Posts list**
  - Fetch posts from a public API
  - Display list with title & body
  - Remove posts from the local list

- 🔍 **Filtering & sorting**
  - Client-side search by title
  - Sorting posts by selected field
  - Logic extracted into custom hooks for reuse

- 📑 **Pagination**
  - Server-side pagination via `_limit` and `_page` query params
  - Total pages calculated from `x-total-count` response header
  - Reusable pagination component with active page highlighting

- 🔁 **Routing (SPA)**
  - `/posts` – main page with posts list
  - `/posts/:id` – post details + comments
  - `/about` – static info page
  - `*` – 404 Not Found page

- 🧩 **Post details**
  - Separate page for a single post
  - Fetch post by ID
  - Fetch and render related comments

- 🧱 **Simple UI Kit**
  - Custom button, input, modal, loader, pagination
  - Navbar with navigation links
  - Base styling via CSS

## Tech stack

- React 18
- React Router DOM v6
- Axios
- Custom React hooks
- Create React App

## API

The app uses a public demo API for posts and comments:

- `GET /posts?_limit={limit}&_page={page}`
- `GET /posts/{id}`
- `GET /posts/{id}/comments`

(Implemented via a small `PostService` abstraction.)

## Project structure

```text
src/
  API/
    PostService.js        # HTTP layer (Axios)
  components/
    PostItem.jsx          # Single post card
    PostList.jsx          # List of posts
    PostForm.jsx          # Create new post form
    NavBar/
      MyNavBar.jsx        # Top navigation bar
    UI/
      Button/MyButton.jsx
      Input/MyInput.jsx
      Modal/MyModal.jsx
      Pagination/MyPagination.jsx
      Loader/MyLoader.jsx
  hooks/
    usePosts.js           # Sorting + search
    useFetching.js        # Async fetching + loading/error
  pages/
    Posts.jsx             # Main posts page
    About.jsx             # Static about page
    PostIdPage.jsx        # Post details + comments
    NotFound.jsx          # 404
  utils/
    pages.js              # getPageCount, getPagesArray
  styles/
    App.css
  App.js
  index.js
