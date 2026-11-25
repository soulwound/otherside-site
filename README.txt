OTHERSIDE — AFTERDARK / Hybrid Scroll Story

Статический многостраничный сайт: HTML, CSS, Vanilla JS.
Главная: Split hero, Hybrid scroll-story, 7 сцен, pinned-like cinematic сцены, collage игровых зон, reveal, лёгкий parallax, индикатор прокрутки.
Страницы: zones, pricing, events, gallery, contacts.

ФОТОГРАФИИ
Сайт не подгружает фотографии извне: все visual slots используют assets/images/*.svg. Сейчас это локальные брендированные заглушки, а не реальные фотографии клуба. Для загрузки публичных фото запустите: python scripts/download_photos.py. Скрипт скачивает найденные кандидаты в assets/images/; затем изображения нужно просмотреть, выбрать подходящие кадры и привязать в CSS. В текущем окружении загрузить бинарные оригиналы не удалось из-за отсутствия сетевого доступа контейнера, поэтому реальные фото не включены в архив.

ФАКТЫ
Контактная страница использует публично указанную локацию: Калининград, Краснооктябрьская, 17. Цены, часы, телефон, количество ПК и частоты мониторов не выдумываются и пока не публикуются.

Открыть index.html или разместить папку на статическом хостинге / GitHub Pages.

HERO VISUAL NOTE
The current hero.svg is an abstract locally stored visual placeholder, not a photograph of the actual club. Replace it with an approved Otherside photo before presenting the site as a factual club website. The CSS typography/layout fix is included in this revision.


PHOTO UPDATE
------------
The project now includes 9 user-supplied photographs in assets/images/.
All site photography is stored locally and loaded from the project itself;
the pages do not request these photographs from external image hosts.

Files:
- interior-orange.webp — warm-lit club interior, hero scene
- interior-dark.webp — dark gaming area, arena scene
- interior-wide.webp — room/interior scene
- gaming-setup-01.webp, gaming-setup-02.webp — gaming stations/details
- vip-detail.webp, vip-room.webp — VIP area photographs
- player-01.webp, player-02.webp — players / atmosphere

Photographs were converted to WebP for more efficient loading.


VERSION 5 UPDATE
----------------
- Rebuilt zones, pricing, events, gallery and contacts as distinct editorial pages.
- Zone feature panels navigate to related sections and gallery.
- Pricing cards navigate to contacts; no unverified prices are fabricated.
- Events page links to the known club communities (VK and Telegram).
- Gallery contains all 9 local photos with a working lightbox, previous/next controls and keyboard navigation.
- Contacts page includes map search and social links.
- Homepage sections now animate into view, mark the active scene, and use scroll-linked parallax on desktop.
- All photographs are local assets in assets/images/.


VERSION 6 UPDATE
----------------
- Pricing page updated with confirmed prices:
  1 hour — 100 RUB
  3 hours — 270 RUB
  5 hours — 350 RUB
- Replaced decorative arrow and close glyphs with inline SVG stroke icons
  across all HTML pages. These are vector paths, not emoji or platform emoji glyphs.
- SVG icons inherit text color and use currentColor, so they remain monochrome
  and consistent on iOS, macOS, Windows and Android.

VERSION 7 — OFFICIAL PRICE LIST
-------------------------------
Pricing page rebuilt from the user-provided Otherside price list.
Includes Comfort 165 Hz, Comfort Plus 240 Hz, Bootcamp & VIP (360/240 Hz),
TV + PS5 zone for up to 4 people / 2 gamepads, bonus points, and two promotions.
All listed prices and bonus values were transcribed from the supplied image.
The pricing layout is responsive; on narrow screens wide tables scroll horizontally.
Icons are inline SVG paths, not emoji glyphs.
