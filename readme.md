Gå in på chrome://extensions/

Klicka på "Load unpacked"

Välj mappen "auctionet"

Klar!

## Firefox

Kör `node build-firefox.mjs` – Firefox-versionen hamnar i `dist/firefox/`.

Gå in på about:debugging#/runtime/this-firefox

Klicka på "Load Temporary Add-on..."

Välj filen `dist/firefox/manifest.json`

Klar! (Tillfälliga tillägg försvinner när Firefox startas om.)
