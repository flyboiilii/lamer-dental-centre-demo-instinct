# La Mer Dental Clinic, Fujairah: unofficial website preview

A bilingual preview (English at `/`, Arabic at `/ar/`) for La Mer Dental Clinic,
Al Shareef Tower, Al Ghurfah Road, Fujairah. Made for the clinic to review. It is
not the clinic's official site and it is not indexed (`noindex, nofollow, nocache`
on every route, and `robots.txt` disallows everything).

Built and checked on 17 December 2026.

## Facts and sources

| Fact on the page | Value used | Source |
| --- | --- | --- |
| Trading name (English) | La Mer Dental Clinic | The clinic's own lit sign on Al Ghurfah Road. Google shows "LAMER DENTAL CENTER", WhatsApp shows "LA MER DENTAL CENTER", Instagram shows "LA MER DENTAL CENTRE". The sign's form is used; the variants are recorded here |
| Trading name (Arabic) | عيادة لا مير لطب الأسنان | The same sign. Google's listing reads مركز لامير لطب الاسنان, Instagram reads مركز لا مير لطب الاسنان; the sign's spelling is used |
| Address | Al Shareef Tower, first floor, flat 105, Al Ghurfah Road, Fujairah | Google listing: "fujairah - alshareef tower, flat 105 - Al Ghurfah Rd"; the sign carries «الطابق الأول 105» |
| Landline | +971 9 277 1797 | Google listing phone field; the sign shows 09-2771797; the Instagram bio shows ☎️Tel:092771797 |
| Mobile / WhatsApp | +971 58 884 4660 | Instagram bio ("Mob/Whatsapp:0588844660") and the sign (058-8844660). `wa.me/971588844660` opens a profile named **LA MER DENTAL CENTER**, which is the WhatsApp Business evidence |
| WhatsApp Business account | Yes: profile name "LA MER DENTAL CENTER" | `https://wa.me/971588844660`, checked 17 Dec 2026. The landline also answers WhatsApp but opens as a plain number with no business name, so the button messages the mobile |
| Hours | Sun-Thu 9:30 AM-10 PM, Fri 5-10 PM, Sat 10:30 AM-10 PM | Google listing hours panel, opened 17 Dec 2026 |
| Rating | 5.0 from 272 reviews | Google listing, 17 Dec 2026 (267 five-star, 2 three-star and 2 one-star of the 272) |
| Treatments | Porcelain veneers (القشور الخزفية); smile design as Smile 3D, Smile 2, Smile Creation | The clinic's own Instagram highlights on instagram.com/lamerclinic, read 17 Dec 2026 |
| Pay-later | "Smile now, pay later" with a Tabby sign on the reception desk | The clinic's own reception photograph in its Google listing |
| Instagram | instagram.com/lamerclinic | The listing's website field, and the profile itself |
| Web presence | Instagram profile plus the Google listing and a LinkedIn company page. **No website of its own** | Name searches in English and Arabic on 17 Dec 2026 return only directories (healthfinder, dentists10, 2GIS, emiratesbz, uaedaleel, emarat.directory, aedentalclinic) and the LinkedIn company page. The listing's website field is `instagram.com` |

Google Maps place: https://www.google.com/maps/search/?api=1&query=LA+MER+Dental+Clinic+Al+Shareef+Tower+Al+Ghurfah+Road+Fujairah&query_place_id=ChIJMZxX3qj59D4Rm0mFUbISGFw

### Review quote

Evangelyn Penafiel, three months ago, on the clinic's Google listing, quoted as
written in English. Chosen because it is an ordinary visit (a wisdom-tooth
extraction) with the same two things the other reviews mention, being gentle and
explaining first, rather than the loudest review on the page. The Arabic route
carries an Arabic rendering labelled as a translation.

### Deliberately left out

- **Doctors.** The clinic publishes no roster. Reviews name Dr. Ali, Dr. Manar
  and Dr. Omnia, and Google surfaces them as review topics, but that is not a
  staff list, so no doctors section is built.
- **Prices.** None published anywhere.
- **Other treatments.** No implants, orthodontics or whitening are published, so
  none are listed.
- **A six-question FAQ, a four-step visit script, a patient-guide block.** These
  were template furniture on the previous version of this page. They are gone.
  What remains is three questions specific to this clinic.

## Palette

Measured from the clinic's own photographs, not from a template:

- `#0B0F3A` ink: the sign's field at night
- `#252C8C` indigo: the royal-blue acrylic panel behind the reception desk
- `#8B84E8` periwinkle and `#45C8DE` cyan: the two lobes of the mark on the wall
- `#FBFAF6` paper, `#4E556E` slate

## Photography

Four photographs, all the clinic's own, from its public Google listing: the
reception, the treatment room, the lit sign at night, and the wall mark. Cropped
and re-encoded, lightly sharpened; the rooms themselves are untouched. No stock
photography anywhere on the page.

## The before-and-after section

The shared before/after section, installed as specified: six pairs in `ba/`
(`case-01` to `case-06`, before and after, 1200x900 webp), rendered with the
shared `.case-gallery` / `.case-pair` / `.case-cell` markup and CSS, labels
"Before" and "After" (قبل / بعد on the Arabic route), images eager rather than
lazy, and the required illustration line under the grid:
"These images are illustrations of typical treatment outcomes. They are not
photographs of this clinic's own patients." (Arabic: «هذه الصور توضيحية لنتائج
علاج نموذجية، وليست صوراً لمرضى هذه العيادة.»)

The pairs were copied from the shared set published at
`https://flyboiilii.github.io/z-clinics/ba/`; nothing was generated here. The
page is static HTML rather than the shared Next tree, so the component's markup
and the three CSS rules were ported rather than its React source.

## Motion

The loader is brand-only and covers first paint; the hero underneath is painted
at full opacity before it lifts, so no first-screen element is ever animated in.
Reveal-on-scroll is armed by JavaScript for below-the-fold sections only, and only
when the browser can observe them, so a failed script leaves the page visible.

## Fonts

Self-hosted in `fonts/`: Newsreader (Latin display, roman and italic), Hanken
Grotesk (Latin text), Amiri (Arabic display) and IBM Plex Sans Arabic (Arabic
text). No font is loaded from another site or another clinic's repository.

## Arabic route

`dir="rtl"` with a mirrored layout built on CSS logical properties, Arabic-Indic
numerals throughout, no letter-spacing (it breaks the cursive joins), heading
line-height 1.32 for Amiri's descenders, and hours written as «من … إلى …» so no
dash can reorder a range. Phone numbers are isolated runs so their groups never
flip.

## Build

```
python3 build.py /lamer-dental-centre-demo-instinct ../build   # repo route
python3 build.py /lamer-dental-centre ../build-user            # user-site route
```

`build.py` writes `index.html`, `ar/index.html`, `robots.txt`, `404.html`,
`favicon.svg` and copies `assets/`, `fonts/` and `photos/`. The base path is the
only argument, because the same page is published twice: the repository
`lamer-dental-centre-demo-instinct` and the `lamer-dental-centre` folder in the
`flyboiilii.github.io` user site.
