# Egyptian Real Estate Platform

A website in English and Arabic for browsing properties for sale and for rent in Egypt. It is a personal project by [Abdelrahman Ali](https://github.com/AA14125), a Computer Science student at the University of Liverpool.

**Status:** working prototype. "EgyptHomes" is a temporary name, and the phone numbers and email addresses are placeholders.

## Features

- Browse all properties, or only those for sale or for rent
- Filter by city, property type and price, and sort the results
- Open a property to see its photos, map, amenities and contact details
- Save favourites, which stay in the browser after a refresh
- Switch between English and Arabic, with a right-to-left layout for Arabic

## Built with

| Tool | Used for |
|---|---|
| React | User interface |
| React Router | Moving between pages |
| Tailwind CSS | Styling |
| Leaflet and OpenStreetMap | Maps |
| Vite | Development server and build |

## How to run it

You need [Node.js](https://nodejs.org) 22.12 or newer, and Git.

```bash
git clone https://github.com/AA14125/egyptian-real-estate.git
cd egyptian-real-estate/egyptian-real-estate
npm install
npm run dev
```

Then open the address shown in the terminal, usually `http://localhost:5173`.

## How it is organised

The site is in the inner `egyptian-real-estate` folder.

| Folder or file | What it holds |
|---|---|
| `src/App.jsx` | Page addresses and saved favourites |
| `src/pages` | Main pages, such as Home, Properties and Property Detail |
| `src/components` | Reusable parts, such as the menu, photo gallery and map |
| `src/context` | The chosen language |
| `src/data` | Property listings and translations |
| `public/images` | Property photos |

There is no server or database yet. Listings are stored in `src/data/properties.js`.

## How I used AI

I built this project by writing prompts for DeepSeek, which generated most of the code. Claude helped me write this README.

## Known issues

- Price limits entered on the home page are not applied to the results. The filters on the Properties page do work.
- The language goes back to English after a refresh.

## Next steps

- Fix the known issues
- Choose a final name and logo
- Add a database and a secure admin page for managing listings
- Publish the site
