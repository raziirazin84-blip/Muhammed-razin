MUHAMMED RAZIN C - PORTFOLIO WEBSITE
====================================

HOW TO PREVIEW
  Extract the ZIP and double-click index.html. (Internet is needed for
  Bootstrap and Google Fonts, which load from a CDN.)

HOW TO DEPLOY ON GITHUB PAGES
  1. Upload everything in this folder to a GitHub repository (index.html in the root).
  2. Settings > Pages > Deploy from a branch > main / (root) > Save.

HOW TO REPLACE IMAGES
  Save your own PNG with the exact filename below and overwrite the file in
  the images/ folder. No code changes are needed. Images are never stretched:
  if your picture has a different shape, it is cropped to fit its frame.

  File               Used for                   Recommended size (px)
  -----------------  -------------------------  ----------------------
  image1.png         Hero portrait (your photo)             1000 x 1250 (4:5)
  image2.png         About portrait             1000 x 1250 (4:5)
  image3.png         Resume section image       1200 x 900  (4:3)
  image4.png         Spare image (not used yet) 1200 x 900  (4:3)
  project1.png       Project 1 thumbnail        1280 x 800  (16:10)
  project2.png       Project 2 thumbnail        1280 x 800  (16:10)
  project3.png       Project 3 thumbnail        1280 x 800  (16:10)
  project4.png       Project 4 thumbnail        1280 x 800  (16:10)
  project5-7.png     Projects 5-7 thumbnails    1280 x 800  (16:10)
  myproject1-7.png   Campaign results shown when a project is clicked   1600 x 1000 (16:10)
                     (1 Tech Vision, 2 Bara'ah, 3 Ezrehyn Dreams, 4 Fareej Eshhafan,
                      5 Bdot, 6 Nooty Liode, 7 Nexa Docs)
  certificate1.png   Google Ads certificate     1600 x 1131 (landscape A4)
  certificate2.png   HubSpot certificate        1600 x 1131
  certificate3.png   Google Analytics cert.     1600 x 1131
  certificate4.png   IPCS Global certificate    1600 x 1131
  certificate5.png   B DOT Academy internship   1600 x 1131
  certificate6.png   Bliz certificate           1600 x 1131
  logo.png           Navbar & footer logo       512 x 512   (square)
  favicon.png        Browser tab icon           256 x 256   (square)
  resume.pdf         Resume download button     any PDF (a starter resume is included)

  Tip: put your face in the upper-middle of portraits; crops keep the top.

THINGS TO EDIT IN index.html
  - Projects: Ezrehyn Dreams, Bara'ah Collective, Nooty Liode and Tech Vision
    (names taken from the logos you sent). No descriptions were provided, so each
    has a placeholder line. Edit the
    description and the "View project" link (href="#projects") to your real
    campaign or case-study URL. Copy a whole <div class="col-md-6 col-lg-4">
    block to add project8.png, etc. 
  - Certifications: to add more, copy a certificate card and use
    certificate7.png, certificate8.png, etc.
  - Experience: the internship card (B DOT Academy, Kozhikode) has no dates or
    duties because none were provided. Add them inside the card in index.html.

COLOURS & LOOK
  Open css/style.css - all main colours are CSS variables at the top (:root):
  --primary (lime), --bg, --surface, --text, --secondary.
  Photos show in black & white and turn colour on hover (like the reference).
  For always-colour photos set  --photo-filter: none;

CONTACT FORM
  The site is static (GitHub Pages), so the form opens the visitor's email app
  addressed to raziirazin84@gmail.com.

FILES
  index.html  css/style.css  js/main.js  images/  resume.pdf

IMAGES INCLUDED
  image1/image2 are your portraits, certificate1-5 are the Google Ads, HubSpot,
  Google Analytics, IPCS Global and B DOT Academy logos, and project1-4 are the
  client logos you sent. Replace them any time with real certificates/campaign
  screenshots using the same filenames.
