# Rudolph Homes website

The pages for the Seattle condo, the Shoreline duplex and the Puyallup duplex, and the guest manual for the condo.

Built with [Hugo](https://gohugo.io): you edit the text files in `content/`, and GitHub turns them into the website after every push to `main`.

| What | File |
|---|---|
| Front page, About us | `content/_index.md`, `content/aboutus.md` |
| A property | `content/seattle/_index.md`, `content/shoreline/_index.md`, `content/puyallup/_index.md` |
| Guest manual | `content/seattle/manual.md` |
| Photos | `content/seattle/photos/` |

## See it on your computer

```sh
./preview.sh
```

Then open http://localhost:1313. The page updates as you save a file.

## This repo is public

Never add door codes, Wi-Fi details, unit numbers, street addresses, personal phone numbers or anything about who lives where.
Guests get those in their Airbnb messages or find them in the condo.
