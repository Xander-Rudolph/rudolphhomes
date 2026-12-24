# Rudolph Homes website

The pages for the Seattle condo, the Shoreline duplex and the Puyallup duplex, and the guest manual for the condo.

Built with [Hugo](https://gohugo.io): you edit the text files in `content/`, and GitHub turns them into the website after every push to `main`.

| What | File |
|---|---|
| Front page, About us | `content/_index.md`, `content/aboutus.md` |
| A property | `content/seattle/_index.md`, `content/shoreline/_index.md`, `content/puyallup/_index.md` |
| Guest manual and downtown scavenger hunt | `content/seattle/manual.md` (edit the stops under `walk`) |
| Photos | `content/seattle/photos/` |
| 3D models of the Puyallup duplex | `content/puyallup/models/`, with a picture of each in `content/puyallup/photos/` |

The Shoreline page lists selected 2022 sale photos under `archive`. Hugo fetches and resizes them when building the site. If a photo is unavailable, the build skips it.

Each home under `units` has an `available` line. `false` greys the home out and hides its details; `true` shows them again. A home's `model` always shows, because it holds no furniture or belongings. When every home on a page is `false`, the interior photos are hidden too and the home page card says "Currently unavailable".
A home's own photos go under its `gallery` and its drawing under `floorPlan`. Both show only while it is available. The drawing comes from `src/puyallup_floor_plan.py` in `house-model`.

`button` is the main link of a page, such as the listing on Airbnb or TurboTenant. It shows only while a home there is available; after that the page asks for an email instead. `askByEmail: true` keeps the email link below the button.

The duplex pages open with Google Street View. To change the view, use Share, then Embed a map in Google Maps, and put the `src` address under `streetView` in the property's `_index.md`. The home page shows the Shoreline illustration and the Puyallup model picture instead.

Nearby garages are listed under `garages` in `content/seattle/_index.md` and appear on the condo page and in the guest manual. When you recheck the rates, update `garagesChecked` too.

Additional condo photos named `airbnb-*.jpg` appear in the Seattle gallery automatically. To give one a specific order and description, rename it without the prefix and add it to `gallery` in `content/seattle/_index.md`.

## See it on your computer

```sh
./preview.sh
```

Then open http://localhost:1313. The page updates as you save a file.

## 3D models

The models are made in the private `house-model` repo (`build_site.sh`). They hold only the building and what is fixed in it: no furniture, cars, cameras
or network equipment. Keep it that way. They are shown with [model-viewer](https://modelviewer.dev) 4.4.0 (`assets/js/`, Apache 2.0 license in `static/licenses/`).

To replace a model: put the new file in `content/<property>/models/`, then renew its picture `photos/model-<name>.jpg`, which shows until the model has
loaded: open the page with `./preview.sh`, wait for the model and take a screenshot of it before turning it. First view and limits are in the page's
front matter (`target`, `orbit`, `min`, `max`, `fov`), in metres and degrees. The roof can't be taken off the outdoor model, because it has no inside.
Thin dotted lines on walls in an automated screenshot come from a browser without a graphics card, not from the model.

## The address

https://welcome.rudolphhome.com. Two things make it work: a `CNAME` record for `welcome` that points to `xander-rudolph.github.io` (DNS only, so GitHub can
get the certificate), and the custom domain under Settings, Pages. `static/CNAME` has no effect, since a GitHub Action publishes the site.
Set the record first and the domain second: the old address starts forwarding at once. After a change of domain, run the "Publish the website"
action again, or the pages look for their styles at the old path.

## This repo is public

Never add door codes, Wi-Fi details, unit numbers, street addresses, personal phone numbers or anything about who lives where.
One exception: the addresses of the Shoreline and Puyallup duplexes, in Street View and on the models, so renters can see where the homes are. The condo's address stays out.
Guests get those in their Airbnb messages or find them in the condo.
