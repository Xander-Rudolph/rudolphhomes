# Rudolph Homes website

The pages for the Seattle condo, the Shoreline duplex and the Puyallup duplex, and the guest manual for the condo.

Built with [Hugo](https://gohugo.io): you edit the text files in `content/`, and GitHub turns them into the website after every push to `main`.

| What | File |
|---|---|
| Front page, About us | `content/_index.md`, `content/aboutus.md` |
| A property | `content/seattle/_index.md`, `content/shoreline/_index.md`, `content/puyallup/_index.md` |
| Guest manual | `content/seattle/manual.md` |
| Photos | `content/seattle/photos/` |
| 3D models of the Puyallup duplex | `content/puyallup/models/`, with a picture of each in `content/puyallup/photos/` |

## See it on your computer

```sh
./preview.sh
```

Then open http://localhost:1313. The page updates as you save a file.

## 3D models

The models are made in the private `house-model` repo (`build_site.sh`). They hold only the building and what is fixed in it: no furniture, cars, cameras
or network equipment. Keep it that way. They are shown with [model-viewer](https://modelviewer.dev) 4.4.0 (`assets/js/`, Apache 2.0 license in `static/licenses/`).

## This repo is public

Never add door codes, Wi-Fi details, unit numbers, street addresses, personal phone numbers or anything about who lives where.
One exception: the house numbers of the Puyallup duplex, on the page and on the models, because the homes are listed for rent there. The street stays out.
Guests get those in their Airbnb messages or find them in the condo.
