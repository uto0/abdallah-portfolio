# Abdallah Osama Portfolio

A static personal portfolio inspired by premium editorial portfolio layouts.

## Run locally

Open `index.html` directly in your browser, or use the VS Code Live Server extension.

## Publish with GitHub Pages

1. Create a new GitHub repository.
2. Upload all files and folders from this project.
3. Open repository **Settings**.
4. Open **Pages**.
5. Select **Deploy from a branch**.
6. Choose `main` and `/root`.
7. Save.

## Important changes

- Replace `YOUR PHOTO` in `index.html` with your real image.
- Replace social media `#` links.
- Replace email and WhatsApp details.
- Replace `YOUR_FORM_ID` with a Formspree form ID.
- Add real project links and descriptions.
- Add your CV file and update the Download CV link.

## Using a real portrait

Replace:

```html
<div class="hero-image placeholder-portrait">
  <span>YOUR<br>PHOTO</span>
</div>
```

with:

```html
<div class="hero-image">
  <img src="assets/images/abdallah.jpg" alt="Abdallah Osama">
</div>
```

Then add this to `css/style.css`:

```css
.hero-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
```
