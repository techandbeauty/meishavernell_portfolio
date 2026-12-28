# Photo and video sizes for Cloudinary

Upload at these sizes (or larger, same shape). Cloudinary shrinks them for you. Keep faces in the middle third of the frame.

| Where | Shape | Minimum size | Cropped? |
|---|---|---|---|
| Hero slideshow (tag `mv-gallery` is the gallery list; hero uses local photos + the same tag) | Landscape 16:9 | 2400 x 1350 | Yes, centered. Portrait photos get cut off on desktop. |
| Home gallery photos (tag `mv-gallery`) | Any shape, portrait 4:5 looks best | 1600 px on the short side, at least 2000 px tall for portrait | No. Shown whole. |
| Home photos 1-4 (`mv-home-1..4`) | Portrait 4:5 or any | 1600 x 2000 | No |
| Finale photo (`mv-feature-photo`) | Portrait 4:5 | 1600 x 2000 | Slightly (center) |
| Finale video (`mv-feature-video`) | Portrait 4:5 or square, MP4, under 60 sec | 1080 x 1350 | Yes, centered |
| Intro video (`mv-intro-video`) | Landscape 16:9 | 1920 x 1080 | Yes |
| About page photos | Portrait 4:5 | 1200 x 1500 | Yes |
| Posters (apps/games) | Portrait 3:4 | 1200 x 1600 | Yes |

Current photos that are too small: p2 (468 x 590) and p6 (470 x 594). They look soft on big screens. Replace them with larger versions.

## Chapters on the home page
Each chapter is a black title card followed by its photos. Edit the `CHAPTERS` list near the top of the script in `index.html` to rename, add, remove or reorder them.
Tag photos in Cloudinary with `mv-ch-1`, `mv-ch-2`, `mv-ch-3` to add them to those chapters, or `mv-gallery` for The Archive.

## Story page pictures (swap by uploading with these public ids)
`mv-story-hero` landscape 16:9, 2400 x 1350, subject on the LEFT third (the headline sits on the right).
`mv-story-1` to `mv-story-5` portrait 4:5, 1200 x 1500, one for each tile: Praxis, OnBase, Codex Labs Institute, MARC, The Journey.

## Managing the site from the admin (meishavernell.com/admin)
- Home Chapters tab: rename title cards, reorder, add or remove chapters, upload photos AND videos straight into a chapter, hide or restore items. Uploads always stay under their chapter, even after you rename it.
- Apps & Games tab: add an app or game (keyboard or controller on the Studio page) and upload the photos and videos for its full-screen sheet.
- Site Photos tab: the footer video/photo (`mv-feature-video`, `mv-footer-photo`, `mv-feature-photo`), intro video and the other single pictures.
- After uploading `firestore.rules`, paste it into Firebase > Firestore > Rules (it now includes `siteConfig`, which stores the chapter list). Put your admin login email where it says falkryneyas@gmail.com.
- Firebase > Authentication > Settings > Authorized domains must include meishavernell.com (and www.meishavernell.com) so admin login works on your real domain.
