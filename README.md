# glrs.dev

My website, <https://glrs.github.io>. GitHub Pages builds it with Jekyll. The pencil drawings are made in the browser by the scripts in `assets/js`.

## Add an article

Add a text file to `_posts`, named like `2027-01-31-my-article.md`:

```
---
title: My article
tags: guide raspberry-pi
image: /assets/pictures/my-picture.jpg
---
The text, in Markdown.
```

- `image` is an ordinary picture, wider than tall, about 1000 pixels wide. The site draws it in pencil and shows the real one when it is pointed at. It is also the picture in link previews.
- `image_line`, if set, is a calmer copy of the picture that only the pencil uses.
- `pencil: light` draws the picture with only a few strokes. This suits busy pictures.
- `published: false` keeps an article off the site. Anyone can still read the file here on GitHub.

## Add something to the playground

Add a text file to `_projects` with a `title`, a `description` and an `image`. It gets a page of its own and a place on the front page. The page can hold any HTML.

A game that is one HTML file can run on its page: use `layout: game` and give the file as `game`. `_projects/GiggleLand.md` is an example. To update GiggleLand itself, replace `assets/giggleland/giggleland.html` with the new `index.html` from its own repository.

## Change the rest

| What | Where |
| --- | --- |
| Front page text | `pages/index.html` |
| About text | `pages/about.md` |
| The drawing beside the About text | `assets/js/walk.js`. Any page with `layout: page` can have one with `sketch:` |
| The big sketches that take turns | `_data/sketches.yml`, drawn in `assets/js/sketches.js` |
| "Code on GitHub" on the Blog page | `_data/code.yml` |
| Footer icons | `_data/contact.yml` |
| Colours, sizes and fonts | `assets/css/site.css` |

## Try it on your computer

`bundle install`, then `bundle exec jekyll serve`.

## Credits

Fonts and icons: [assets/fonts/LICENSES.md](assets/fonts/LICENSES.md). `assets/pictures/raspberry-pi.jpg` is from the [Raspberry Pi documentation](https://github.com/raspberrypi/documentation), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
