# Movies & TV Explorer

Movies & TV Explorer is a responsive web app for finding movies and TV shows. It was built for **CSE-2340 Software Development I (MP5-MP6)** and grew out of the earlier TV Show Explorer project. Search both catalogs, read details, browse episodes of TV shows, and save everything to one watchlist that is still there after you refresh the page.

## Developer Information

| | |
|---|---|
| **Developer** | Mohammad Muhaiminur Rahman |
| **GitHub** | [MRT-Tahmid](https://github.com/MRT-Tahmid) |
| **Institution** | International Islamic University Chittagong (IIUC) |
| **Department** | Computer Science and Engineering |
| **Course** | CSE-2340 — Software Development I |
| **Assessment** | Mini Project 5–6 (MP5–MP6), individual academic project |
| **Project** | Movies & TV Shows Explorer |
| **Repository** | [https://github.com/MRT-Tahmid/movies-tv_series-explorer](https://github.com/MRT-Tahmid/movies-tv_series-explorer) |
| **Live website** | [https://movies-tvseries-explorer.vercel.app/](https://movies-tvseries-explorer.vercel.app/) |
| **Email** | [muhaiminur.rahman2005@gmail.com](mailto:muhaiminur.rahman2005@gmail.com) |

The same information is shown inside the app on the **About** page (top navigation).

## Features
- **Home:** cinematic hero with search, a featured movie, Trending Movies and Popular TV Shows rows
- **Movies:** search by title, trending list, genre filter, sort by rating, details (overview, release date, genres, runtime, rating, poster)
- **TV Shows:** search by title, top-rated list, genre filter, sort by rating, details with schedule (when available) and episodes by season
- **My Watchlist:** one list for movies and TV shows, each marked with a Movie / TV show badge, filter by type, remove items, helpful empty state
- Loading, error and empty states (details and episodes have a "Try again" button)
- Placeholder when a poster is missing
- Accessible details window: close button, Escape key, click outside, page behind disabled, focus returns to the button you used, background scrolling locked
- **About page:** project information, developer card and academic project details
- Responsive layout for phones, tablets, laptops and large screens, with a mobile menu

## Technologies
- React with React Router
- Vite (development server and build)
- CSS3 and JavaScript (ES6+)
- `fetch()` with `async/await`
- Browser Local Storage
- TVmaze API and TMDB API
- Hosted on Vercel, no backend

## APIs

### TV shows: TVmaze (no key needed)
Base URL: `https://api.tvmaze.com`

| Purpose | Endpoint |
|---|---|
| Search | `/search/shows?q=QUERY` |
| Details | `/shows/ID` |
| Episodes | `/shows/ID/episodes` |
| Top-rated list | `/shows?page=0` |

### Movies: TMDB (free API key needed)
Base URL: `https://api.themoviedb.org/3`

| Purpose | Endpoint |
|---|---|
| Search | `/search/movie?query=QUERY` |
| Trending | `/trending/movie/week` |
| Details | `/movie/ID` |
| Genre names | `/genre/movie/list` |

TMDB requires a key, so movies will not load until you add one. TV shows work without it.

## Set up your TMDB API key
1. Create a free account at <https://www.themoviedb.org/signup>.
2. Open **Settings > API** and request a key (choose **Developer**, personal or educational use).
3. Copy the **API Key** (the short v3 key, not the long "Read Access Token").
4. Create a file named `.env.local` in the project root:
   ```
   VITE_TMDB_API_KEY=paste-your-key-here
   ```

`.env.local` is ignored by Git. Because this is a front-end project, the key is still visible in the browser on the deployed site, so never use a paid or private key this way.

## Run the project
You need [Node.js](https://nodejs.org) and an internet connection.

```bash
npm install
npm run dev
```

Open the address shown in the terminal (usually <http://localhost:5173>). Use `npm run build` to create the production version in `dist/`.

## Project structure
```
├── index.html
├── css/style.css        (all styling, imported by src/index.css)
├── src/
│   ├── components/      (Navbar, Footer, cards, details window, toast)
│   ├── hooks/           (useWatchlist)
│   ├── pages/           (Home, Browse, About)
│   ├── services/        (TMDB and TVmaze requests)
│   ├── App.jsx          (routes and watchlist page)
│   └── main.jsx
├── vercel.json
└── vite.config.js
```

## Local Storage and the watchlist
The watchlist is stored in your own browser under the key `moviesTvWatchlist`. Movies and TV shows share **one array** because every item has the same shape:

```js
{ key: "movie-27205", type: "movie", id: 27205, title: "Inception",
  image: "https://...", rating: 8.4, genres: ["Action"], year: "2010" }
```

`type` says whether it is a movie or a TV show, and `key` (`type` + `id`) is unique, so a movie and a TV show with the same id never clash and the same title cannot be saved twice. The array is saved with `JSON.stringify()` and read back with `JSON.parse()` when the page opens. When loading, damaged or duplicate entries are dropped, and if storage is blocked or corrupted the app starts with an empty list instead of breaking. Favorites saved by the earlier TV-only version (key `tvShowExplorerFavorites`) are picked up automatically as TV shows.

There is no server or database, so the watchlist stays on one browser on one device, and clearing site data removes it.

## Testing checklist
- Without a key: TV shows load and movies show an error message.
- With a key: search `inception` in Movies and `batman` in TV Shows.
- Filter by genre, sort by rating, clear the search.
- Add a movie and a TV show to the watchlist, refresh, and check both are still there.
- Open View Details, then close with Escape, the close button, or by clicking outside.
- Refresh `/movies` and `/about` on the deployed site: no 404.
- Check the layout on desktop, tablet and phone widths.

## Screenshots
Take screenshots, save them in `screenshots/`, and update these lines:

```
![Home](screenshots/home.png)
![Movies](screenshots/movies.png)
![TV shows](screenshots/tv.png)
![Watchlist](screenshots/watchlist.png)
```

## Deploy on Vercel
1. Import the repository in [Vercel](https://vercel.com).
2. Add the environment variable `VITE_TMDB_API_KEY` for Production and Preview.
3. Deploy. `vercel.json` already sets the Vite build and makes direct page links work.

## Credits
TV data provided by [TVmaze](https://www.tvmaze.com). This product uses the TMDB API but is not endorsed or certified by TMDB.

Developer: Mohammad Muhaiminur Rahman (GitHub: MRT-Tahmid), Computer Science and Engineering, International Islamic University Chittagong.

## GitHub repository "About" box
Use these values in the repository sidebar (the gear icon next to **About**):

- **Description:** An interactive Movies & TV Shows Explorer built with React and Vite using TMDB and TVmaze APIs.
- **Website:** https://movies-tvseries-explorer.vercel.app/

GitHub's About panel only holds a description, website and topics, so the detailed developer information lives in this README and on the website's About page.