# Deployment mit Cloudflare Pages

Live- und Test-Version laufen in **einem** Cloudflare-Pages-Projekt:

| Branch          | Umgebung   | Adresse                                                  | Suchmaschinen |
| --------------- | ---------- | -------------------------------------------------------- | ------------- |
| `main`          | Production | `cation.studio` (+ `<projekt>.pages.dev`)                | indexiert     |
| `test`          | Preview    | `test.<projekt>.pages.dev` (optional `test.cation.studio`) | `noindex`     |
| andere / PRs    | Preview    | `<branch>.<projekt>.pages.dev`                           | `noindex`     |

Gebaut wird mit `scripts/cloudflare-build.sh`. Bei jedem Branch außer `main` legt das Skript
zusätzlich `public/_headers` (`X-Robots-Tag: noindex, nofollow`) und eine `robots.txt` mit
`Disallow: /` an.

## 1. Projekt anlegen

1. Im Cloudflare-Dashboard: **Workers & Pages → Erstellen → Pages → Mit Git verbinden**.
   (Falls zuerst „Workers“ angeboten wird: auf den Pages-Reiter bzw. „Pages-Projekt erstellen“ wechseln.)
2. GitHub verbinden und das Repo `cationstudio/cationstudio.github.io` auswählen.
3. Build-Einstellungen:
   - **Production-Branch:** `main`
   - **Framework-Preset:** None
   - **Build-Befehl:** `bash scripts/cloudflare-build.sh`
   - **Ausgabeverzeichnis:** `public`
4. **Umgebungsvariablen** (für Production **und** Preview):

   | Name           | Wert      |
   | -------------- | --------- |
   | `HUGO_VERSION` | `0.158.0` |
   | `GO_VERSION`   | `1.24.0`  |
   | `NODE_VERSION` | `22`      |

5. Speichern und den ersten Build abwarten. Danach ist die Seite unter `<projekt>.pages.dev` erreichbar.

## 2. Preview-Branches einstellen

**Einstellungen → Builds → Branch-Steuerung**

- Preview-Branches: entweder „Alle Nicht-Production-Branches“ (inkl. PR-Vorschauen) oder
  „Benutzerdefiniert“ mit nur `test`, um Builds zu sparen (Free-Plan: 500 Builds/Monat).

Nach dem ersten Push auf `test` ist die Test-Version unter `test.<projekt>.pages.dev` erreichbar.

## 3. Test-Seite schützen (optional, empfohlen)

**Einstellungen → Allgemein → Zugriffsrichtlinie → Aktivieren** (Cloudflare Access, kostenlos bis 50 Nutzer).
Danach z. B. Regel „E-Mail endet auf `@cation.studio`“. Damit sind alle Preview-Adressen nur nach
Login erreichbar.

## 4. Domains umstellen

> Erst umstellen, wenn die Seite unter `<projekt>.pages.dev` korrekt aussieht. Bis dahin läuft
> GitHub Pages unverändert weiter.

1. **DNS zu Cloudflare umziehen** (nötig für die Hauptdomain `cation.studio`):
   - In Cloudflare **Domain hinzufügen** → `cation.studio`, Free-Plan.
   - Cloudflare liest die vorhandenen DNS-Einträge ein. **Unbedingt prüfen**, dass alle Einträge
     übernommen wurden, besonders **MX/TXT für E-Mail** (SPF, DKIM, DMARC) und evtl. Verifizierungen.
   - Beim Domain-Registrar die Nameserver auf die beiden von Cloudflare genannten ändern.
2. **Custom Domain im Pages-Projekt:** Projekt → **Benutzerdefinierte Domains → Hinzufügen** →
   `cation.studio` (und ggf. `www.cation.studio`). Cloudflare ersetzt dabei die alten
   GitHub-Pages-Einträge (A-Records auf `185.199.108–111.153`).
3. **Test-Domain (optional):** `test.cation.studio` als weitere benutzerdefinierte Domain hinzufügen
   und als CNAME auf `test.<projekt>.pages.dev` zeigen lassen.
   Wichtig: In diesem Fall die Zugriffsrichtlinie (Schritt 3) auch für `test.cation.studio` einrichten,
   sie gilt sonst nur für `*.pages.dev`.

## 5. GitHub Pages abschalten

Wenn `cation.studio` über Cloudflare ausgeliefert wird:

1. `.github/workflows/main.yml` und `CNAME` aus dem Repo entfernen.
2. Im GitHub-Repo unter **Settings → Pages** die Custom Domain entfernen und Pages deaktivieren.

## Hinweise

- `_redirects` im Repo-Root wird nicht nach `public/` kopiert und ist damit wirkungslos (wie bisher).
  Cloudflare Pages liefert bei unbekannten Pfaden automatisch `404.html` aus.
- Lokal testen: `CF_PAGES_BRANCH=test bash scripts/cloudflare-build.sh` (bzw. `main`).
