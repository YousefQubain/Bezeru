# Museum design

One stylesheet, one script and a folder of objects. Every page loads them from the last lines of its `<head>`.

- **Adding an article:** publish as before (card in `index.html` and `articles.html`). It gets an object automatically.
- **Choosing its object:** add a line to `OBJECTS` in `museum.js`: article file name, then image name from `objects/` and a short label.
- **New article pages:** copy the "Museum design" lines from the `<head>` of an existing article.
- **After editing** `museum.css` or `museum.js`, raise the `?v=` number in the pages so visitors get the new version.
