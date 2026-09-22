import concurrent.futures, pathlib, urllib.request
commit='98a1fe67b439324ddc857f47fbdce056600a4329'
names='button button-group toggle toggle-group input textarea input-group checkbox radio-group switch select combobox slider card badge separator tabs dialog alert-dialog popover dropdown-menu tooltip sheet progress spinner toast label field calendar carousel sidebar avatar collapsible skeleton scroll-area'.split()
def fetch(name):
    url=f'https://raw.githubusercontent.com/shadcn-ui/ui/{commit}/apps/v4/registry/bases/base/ui/{name}.tsx'
    pathlib.Path(f'vendor/upstream/ui/{name}.tsx').write_bytes(urllib.request.urlopen(url).read())
with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool: list(pool.map(fetch,names))
for remote,local in [('LICENSE.md','LICENSE.md'),('apps/v4/package.json','package.json')]:
    pathlib.Path('vendor/upstream/'+local).write_bytes(urllib.request.urlopen(f'https://raw.githubusercontent.com/shadcn-ui/ui/{commit}/{remote}').read())
print('Fetched',len(names),'upstream components')
