"""Download candidate public Otherside photographs into assets/images.
Run from project root: python scripts/download_photos.py
Review downloaded images and assign them to the visual slots in site.css.
"""
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.error import URLError, HTTPError
ROOT=Path(__file__).resolve().parents[1]; OUT=ROOT/'assets'/'images'; OUT.mkdir(exist_ok=True,parents=True)
SOURCES={
'otherside-room-01.jpg':'https://avatars.mds.yandex.net/get-altay/13308954/2a0000018f1ad518be6ce38f00df405b3af9/XXL_height',
'otherside-building-01.jpg':'https://avatars.mds.yandex.net/get-altay/10350441/2a0000018df8439947f37f0c50581f1ebfa1/XXL_height',
'otherside-zone51-01.jpg':'https://tildacdn.com/tild3438-6161-4365-a164-336234373939/photo_2024-05-31_11-.jpg',
'otherside-zone51-02.jpg':'https://tildacdn.com/tild6163-6437-4963-b438-383836346464/photo_2024-05-31_11-.jpg',
'otherside-zone51-03.jpg':'https://tildacdn.com/tild3033-3563-4437-b062-356338663635/Mask_group22.jpg',
'otherside-zone51-04.jpg':'https://tildacdn.com/tild3237-3762-4631-b739-383764653635/IZs-LbvJwnk.jpg'}
for name,url in SOURCES.items():
 try:
  req=Request(url,headers={'User-Agent':'Mozilla/5.0'})
  with urlopen(req,timeout=25) as r: data=r.read(); kind=r.headers.get('Content-Type','')
  if not kind.startswith('image/') or len(data)<10000: print('SKIP',name,kind,len(data)); continue
  (OUT/name).write_bytes(data); print('OK',name,len(data))
 except (HTTPError,URLError,TimeoutError,OSError) as e: print('FAIL',name,e)
print('Загрузки, если успешны, сохранены локально в assets/images/.')
