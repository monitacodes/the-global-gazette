# The Global Gazette

*All the world's news, plainly told.*

A global news app styled like a 1940s broadsheet newspaper — yellowed
newsprint, black ink only, a blackletter masthead, and stark grayscale
photos. Headlines are live from the free [newsdata.io](https://newsdata.io/)
API.

Built with React 19, Vite, react-router and react-bootstrap. Patterned on
`react-project-news-app` via `/clone-app-from-spec`; the full feature
contract is in [`app-spec.yaml`](./app-spec.yaml).

## Run it

```bash
npm install
cp .env.example .env    # paste your newsdata.io API key into .env
npm run dev             # opens on http://localhost:5173
```

Without a key the app still runs — the pages just stay empty.

## Pages

- **Front page (`/`)** — masthead with dateline, then Technology, Sports
  and Business shelves, each fetching 9 fresh articles.
- **Latest News (`/latest-news`)** — search box + country dropdown over a
  grid of article cards. Fetches on load, on country change, and on search.
- Every card links out to the original story. Subscribe/Login in the navbar
  are intentionally unbuilt routes.

## Architecture

```mermaid
flowchart TD
    main["main.jsx<br/>(entry: React + router + theme CSS)"] --> App["App.jsx<br/>(navbar + routes)"]
    App --> Navbar["AppNavbar.jsx"]
    App -->|"/"| FrontPage["FrontPage.jsx<br/>(masthead + 3 category shelves)"]
    App -->|"/latest-news"| LatestNews["LatestNews.jsx<br/>(search + country filter)"]
    FrontPage -->|"article prop"| Article["Article.jsx<br/>(one card per story)"]
    LatestNews -->|"article prop"| Article
    FrontPage <-->|"fetch"| API[("newsdata.io API")]
    LatestNews <-->|"fetch"| API
    Theme["index.css<br/>(1940s newspaper theme)"] -.styles.-> App
```

Data flow in one sentence: a page builds a newsdata.io URL from its state,
fetches it in a `useEffect`, stores `results` with `useState`, and maps the
array to `<Article />` cards.

## Files

```
src/
  main.jsx              entry point
  App.jsx               navbar + route table
  index.css             the whole 1940s theme
  components/
    AppNavbar.jsx        top rule bar
    Article.jsx          one story as a card
  pages/
    FrontPage.jsx        masthead + category sections
    LatestNews.jsx       search + country filter
  assets/
    article-fallback.svg photo placeholder
```
