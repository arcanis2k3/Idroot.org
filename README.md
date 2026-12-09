# Idroot.org

Idroot.org website

## Live-Support-Chat

Besucher können über eine Chat-Blase mit einem KI-Assistenten schreiben. Der Browser spricht nur mit `/api/chat` auf dieser Website. Der Schlüssel für die xAI-API bleibt ein Secret des Workers und steht nicht im JavaScript.

Dieses Repository ist ein Cloudflare **Worker mit statischen Assets** (`wrangler.jsonc`, Feld `assets.directory`), kein Cloudflare-Pages-Projekt. Deshalb gibt es kein `/functions`-Verzeichnis. Die Route `/api/chat` hängt am Worker `idrootorg`. Unbekannte Pfade und alle Dateien der Website liefert weiter die Asset-Schicht aus.

### Wissen und Verhalten ändern

Nur diese drei Dateien pflegen, wenn sich Angebot oder Ton ändern. Widget und Worker müssen dafür nicht angefasst werden.

| Datei | Inhalt |
| --- | --- |
| `support/knowledge.md` | Fakten, die der Assistent nennen darf. Ausgangspunkt aus den aktuellen Seiten, deutlich als solcher markiert. |
| `support/system-prompt.md` | Kurze Verhaltensregeln. Die Platzhalter `{{SUPPORT_EMAIL}}` und `{{KNOWLEDGE}}` stehen lassen. |
| `support/config.json` | `supportEmail`: Adresse für menschliche Hilfe. Steht auf den öffentlichen Seiten als `contact@idroot.org`. |

`support/knowledge.md` ist absichtlich auf Englisch, weil die Seiten so ausgewertet wurden. Der Assistent antwortet trotzdem in der Sprache der Besucherin oder des Besuchers. Die Datei kann später auf Deutsch umgeschrieben werden. Nach jeder Änderung neu deployen, damit der Worker die neue Fassung liest.

### Öffentliche Seiten

Startseite und Produktseiten liegen je Sprache unter `/en/`, `/de/`, `/es/`, `/pt/` und `/ja/`. Die Texte stehen in `scripts/render-site.mjs`. Nach einer Textänderung:

```bash
node scripts/render-site.mjs
```

Die erzeugten HTML-Dateien gehören ins Git. Der Worker hat keinen Build-Schritt. Impressum, Nutzungsbedingungen und Datenschutzerklärung nicht über dieses Skript ändern.

### `XAI_API_KEY` in Cloudflare setzen

1. [console.x.ai](https://console.x.ai/) öffnen und einen API-Schlüssel anlegen.
2. Im Cloudflare-Dashboard: **Workers & Pages** → Worker **idrootorg** → **Settings** → **Variables and Secrets**.
3. Ein **Secret** anlegen. Name exakt `XAI_API_KEY`, Wert ist der Schlüssel.
4. Den Schlüssel nicht ins Git, nicht in `wrangler.jsonc` und nicht in eine Datei unter `chat/` schreiben.

Auf der eigenen Maschine, mit angemeldetem Wrangler, geht dasselbe so:

```bash
npx wrangler secret put XAI_API_KEY
```

Dieser Stand setzt den Schlüssel nicht und ändert keine Einstellung im Cloudflare-Konto.

Ohne Secret antwortet `/api/chat` mit `not_configured`. Die übrigen Seiten bleiben erreichbar.

### Modell ändern

Der Modellname steht in `wrangler.jsonc` unter `vars.XAI_MODEL`. Voreingestellt ist `grok-4.20-0309-non-reasoning`. Laut [Modellseite](https://docs.x.ai/docs/models/grok-4.20-0309-non-reasoning) ist das die schnelle Non-Reasoning-Variante von Grok 4.20: **$1.25 Eingabe und $2.50 Ausgabe pro 1 Million Tokens**, solange der Prompt unter 200.000 Tokens bleibt. Cached Input kostet dort $0.20 pro 1 Million Tokens. Ab 200.000 Prompt-Tokens gelten $2.50 Eingabe und $5.00 Ausgabe für alle Tokens der Anfrage. Kurze Support-Chats bleiben unter dieser Schwelle. Zum Wechseln den Wert in `wrangler.jsonc` ändern und neu deployen.

Eine Variable `XAI_MODEL` nur im Dashboard zu setzen, reicht nicht dauerhaft: `npx wrangler deploy` schreibt die `vars` aus `wrangler.jsonc` wieder zurück. Für lokale Tests kann `XAI_MODEL` in `.dev.vars` stehen. Die erlaubten Namen stehen in der [xAI-Dokumentation](https://docs.x.ai/).

### Lokal starten

```bash
cp .dev.vars.example .dev.vars
npx wrangler dev
```

Dann im Browser `http://127.0.0.1:8787/en/index.html` öffnen. In `.dev.vars` einen echten Schlüssel eintragen und `XAI_API_BASE` nicht setzen.

Ohne echten Schlüssel den mitgelieferten Mock verwenden. Erstes Terminal:

```bash
node test/mock-xai.mjs
```

In `.dev.vars`:

```bash
XAI_API_KEY=test-local-key
XAI_API_BASE=http://127.0.0.1:8788/v1
```

Zweites Terminal: `npx wrangler dev`. Der Mock prüft nur, dass ein Bearer-Schlüssel ankommt, und wiederholt die Frage. `XAI_API_BASE` mit `http://` gilt nur für `localhost` und `127.0.0.1`. In Produktion weglassen, dann gilt `https://api.x.ai/v1`.

Die Prüfungen ohne Netzwerk:

```bash
node --test test/chat.test.mjs
```

### Deploy

```bash
npx wrangler deploy
```

Der Worker-Name in `wrangler.jsonc` ist `idrootorg`. Vor dem ersten produktiven Deploy muss `XAI_API_KEY` als Secret existieren.

### Widget auf Seiten

Auf den Inhaltsseiten steht vor `shared.js`:

```html
<script src="/chat/widget.js" defer></script>
```

Neue Seiten brauchen dieselbe Zeile. `chat/widget.js` lädt `chat/widget.css` in ein Shadow DOM, damit spätere Änderungen an `shared.css` das Widget nicht zerschießen und das Widget die Seite nicht umbaut. Der Verlauf einer Registerkarte liegt in `sessionStorage`. Der Worker speichert keine Gespräche.

Weiterleitungseiten (`/index.html`, `/privacy.html` und die kurzen Aliasse) binden das Widget nicht ein, weil sie sofort weiterleiten.

### Grenzen

- Eine Nachricht darf 2000 Zeichen haben, der Verlauf 16 Nachrichten.
- Pro IP-Adresse 8 Anfragen in 10 Minuten, zusätzlich 30 Anfragen pro Minute für die ganze Worker-Isolate. Das Limit liegt nur im Speicher der Isolate, gilt nicht weltweit und ersetzt keine Cloudflare-WAF-Regel.
- CORS erlaubt `https://idroot.org` und `https://www.idroot.org`. Weitere Origins kommagetrennt in der Variable `ALLOWED_ORIGINS`. Lokal sind `localhost` und `127.0.0.1` erlaubt.
- Antworten kommen als Stream (`text/event-stream`).

### Hinweis vor dem Livegang

Die veröffentlichte Datenschutzerklärung erwähnt diesen Chat nicht. Nachrichten werden zur Antwort an die xAI-API gesendet. Die Erklärung sollte ergänzt werden, bevor der Chat öffentlich genutzt wird.
