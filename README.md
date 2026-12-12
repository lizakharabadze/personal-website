# liza kharabadze — site

Plain HTML and one stylesheet. No build step, no JavaScript, no dependencies.

## how it's organized

```
index.html            homepage
style.css             all styling (edit the values at the top)
books.html            a category page (one per category)
books/                that category's project pages
images/               all pictures, e.g. images/books/project-name/01.jpg
_template.html        copy this to start a new project page
404.html              "nothing here" page
```

## add a project
1. Copy `_template.html` into the category folder, e.g. `things/new-thing.html`.
2. Edit the title, the category link at the top, the text and the images.
3. Add a line for it on the category page (`things.html`), newest at the top.

## add a photo
Put the file in `images/<category>/<project>/` and add to the project page:
```html
<figure>
  <img src="../images/things/new-thing/04.jpg" alt="" loading="lazy">
</figure>
```
Export images around 2000px on the long side, JPG, quality ~80, so pages stay fast.

## add a film
YouTube or Vimeo, on the project page:
```html
<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/VIDEO_ID" allowfullscreen></iframe></div>
```

## add, rename or remove a category
1. Copy a category page (e.g. `things.html` → `films.html`) and make a `films/` folder.
2. Add one line to the list in `index.html`.
To remove one, delete its line in `index.html` (and the page and folder if you like).

## publish on GitHub Pages
1. Make a repository and upload everything in this folder to it.
2. Settings → Pages → Deploy from a branch → `main`, `/ (root)`.
3. To use your own domain, add it in the same settings page.

To test locally, just open `index.html` in a browser.
