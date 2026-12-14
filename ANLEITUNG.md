# Anleitung: Inhalte der CoRoLab-Website ändern

Diese Anleitung ist für alle im Lab. **Du brauchst keinen Code, kein Programm und keine Installation** – nur einen
GitHub-Account mit Zugriff auf das Repository `CoRoLab-Berlin/website`.

---

## 1. Das Wichtigste in 30 Sekunden

1. Alle Texte liegen im Ordner **`content`**. Zu jeder Seite bzw. Section gibt es mindestens ein `*_en[_en|_de].md` oder ein `*_de[_en|_de].md` file.
2. Datei öffnen → **Stift-Symbol ✏️** (Edit) → ändern → **Commit changes** (grüner Button).
3. Nach ca. 2 Minuten ist die Änderung live. Fehler? Dann bleibt die alte Seite online (siehe Abschnitt 9).

> Tipp: Wenn du dir unsicher bist, wähle beim Commit **„Create a new branch … and start a pull request"**. Dann
> wird nichts live, bevor jemand zugestimmt hat.

---

## 2. Wo steht was?

| Was willst du ändern? | Datei / Ordner |
|---|---|
| Menü-Beschriftungen, Footer, feste Texte | `content/site[_en|_de].md` |
| Startseite (Titel, Foto, Text, Bildstreifen, Partnerlogos) | `content/pages/home[_en|_de].md` |
| Kontakt-Seite | `content/pages/contact[_en|_de].md` |
| Impressum / Disclaimer | `content/pages/disclaimer[_en|_de].md` |
| **Projekte** (eine Datei pro Projekt) | `content/projects/` |
| **Hardware** (eine Datei pro Roboter) | `content/hardware/` |
| **Forschung** (Themen) | `content/work/` |
| **Team** (eine Datei pro Person) | `content/team/` |
| **Lehre** (eine Datei pro Modul) | `content/teaching/` |
| **Publikationen** (eine Datei pro Kategorie) | `content/publications/` |
| Überschrift + Einleitung einer Rubrik | `content/<rubrik>/_index[_en|_de].md` |
| Bilder, PDFs | `public/images/…`, `public/pdfs/…` |

`<sprache>` ist `en` oder `de`.

---

## 3. Aufbau einer Datei

Jede Datei besteht aus zwei Teilen:

```
---
title: EPI
description: Kurzbeschreibung für die Karte.
timespan: 2019 - 2021
status: Active
---
Hier steht der normale Text (Markdown). Das ist der Inhalt der Detailseite.
```

* **Oben zwischen den `---`-Zeilen:** „Felder" (`name: Wert`). Sie steuern Titel, Bild, Reihenfolge usw.
* **Darunter:** der Fließtext in Markdown.

Regeln für die Felder (hier passieren die meisten Fehler):

* Format immer `feldname: Wert` – mit **Leerzeichen nach dem Doppelpunkt**.
* Enthält der Wert einen Doppelpunkt, in Anführungszeichen setzen: `title: "Roboter: eine Geschichte"`.
* Die `---`-Zeilen oben und unten nicht löschen.
* Listen (z. B. mehrere Bilder) so schreiben – mit Einrückung:
  ```
  images:
    - images/projects/foto1.jpg
    - images/projects/foto2.jpg
  ```

---

## 4. Text formatieren (Markdown)

| Du schreibst | Ergebnis |
|---|---|
| `## Überschrift` | Zwischenüberschrift |
| `**fett**` und `*kursiv*` | **fett**, *kursiv* |
| `[Linktext](https://example.com)` | Link |
| `- Punkt` (pro Zeile) | Aufzählung |
| `1. Punkt` | nummerierte Liste |
| Leerzeile | neuer Absatz |
| zwei Leerzeichen am Zeilenende | Zeilenumbruch im selben Absatz |
| `![Bildbeschreibung](images/projects/foto.jpg)` | Bild im Text |

Im GitHub-Editor gibt es oben den Reiter **Preview** – damit siehst du vor dem Speichern, wie der Text aussieht.

---

## 5. Neues anlegen (Projekt, Roboter, Person, Modul …)

1. Gehe in den passenden Ordner, z. B. `content/en/projects`.
2. **Add file → Create new file**.
3. Dateiname: nur Kleinbuchstaben, Zahlen und Bindestriche, Endung `[_en|_de].md`, z. B. `mein-projekt[_en|_de].md`.
   Der Dateiname wird Teil der Adresse (`…/projects/mein-projekt/`).
4. Kopiere die passende Vorlage aus dem Ordner [`templates`](templates) hinein und fülle sie aus.
5. **Commit changes**.

Auf Deutsch dasselbe in `content/de/…` mit **demselben Dateinamen**.

### Felder je Bereich

**Projekt** (`projects`)

| Feld | Pflicht | Bedeutung |
|---|---|---|
| `title` | ja | Name |
| `description` | nein | Kurztext auf der Karte |
| `timespan` | nein | z. B. `2023 - 2025` (Neueste Projekte stehen oben) |
| `status` | nein | `Active` (Laufend) oder `Completed` (Abgeschlossen) in beiden Sprachdateien verwenden |
| `images` | nein | Liste von Bildern (das erste erscheint auf der Karte) |
| `partners` | nein | Liste mit `name`, `logo` (Dateipfad unter `public/`) und optionaler `url` je Partner |
| `link` | nein | externer Link (Button „Read more" auf der Detailseite) |
| `order` | nein | feste Reihenfolge (kleine Zahl = weiter oben) |

Ein Beispiel für `partners` steht in `templates/project.md`. Die Logos erscheinen auf der
Projektkarte und am Ende der Detailseite unter „Partners“. Dort öffnet ein Klick auf das Logo
die Partnerwebsite, wenn eine `url` eingetragen ist.

**Hardware** (`hardware`): `title`, `status`, `image`, `imagePosition`, `order`, `description`.

* Die Übersicht zeigt eine Kachel pro Roboter. Ein Klick öffnet die Detailseite: Bild links, daneben der Text
  unter den `---`, Videos und weitere Bilder als kleine Galerie darunter.
* `status`: `Active`, `Retired` oder `Archived` (genau so geschrieben, auch in deutschen Dateien) – oder weglassen.
  Er erscheint als Abzeichen auf Kachel und Detailseite. Die angezeigten Wörter (z. B. „Aktiv“) stehen in
  `content/site_<sprache>.md` unter `ui: hardwareStatus:`.
* Reihenfolge der Kacheln: erst `Active`, dann `Retired`, dann `Archived`, dann ohne Status; innerhalb davon nach
  `order` (kleine Zahl = weiter vorne).
* Der Kacheltext ist automatisch der erste Absatz des Textes. Nur wenn die Kachel etwas anderes zeigen soll, ein
  kurzes `description:` setzen (es erscheint nicht auf der Detailseite).
* `imagePosition: top|center|bottom` bestimmt, welcher Teil des Bildes beim Zuschneiden sichtbar bleibt.

Jeder Roboter folgt derselben Vorlage (Labels auf Englisch, wie auf der Seite):

```markdown
**NAME** is a … robot by [HERSTELLER](https://…). It arrived in our lab in JAHR and is used for research on THEMA.

**Technical Specification:**
- 22 DoF
  - 12-DoF legs: 6-DoF for each leg
  - 8-DoF arms: 4-DoF for each arm
- Height: … · Weight: … · Payload: …

**Sensors:** Kamera, IMU, …

**Links:** [Hersteller](https://…) · [PDF info](https://…)

**Videos:**

[Bildunterschrift](https://www.youtube.com/watch?v=…)
[Bildunterschrift](https://www.youtube.com/watch?v=…)
```

Videos und weitere Bilder (`![Text](images/…)`, je eines pro Zeile) erscheinen als kleine Galerie mit bis zu
drei Spalten. Ein Video bekommt eine Bildunterschrift, wenn der Link als `[Text](YouTube-Link)` geschrieben ist;
ein nackter YouTube-Link zeigt das Video ohne Unterschrift.

**Forschung** (`work`): `title`, `description`, `image`, `link`, `order`.
Gibt es keinen Text darunter, aber einen `link`, führt die Karte direkt auf diese externe Seite.

**Team** (`team`)

| Feld | Pflicht | Bedeutung |
|---|---|---|
| `name` | ja | Vor- und Nachname |
| `role` | ja | Rolle, z. B. `Head of Lab`, `Research Assistant` |
| `description` | nein | eine Zeile über die Person |
| `image` | nein | Foto, quadratisch ist am schönsten |
| `extern` | nein | Hochschule bei externen Personen, erscheint in Klammern hinter dem Namen (z. B. `HTW`) |
| `scholar`, `website`, `email` | nein | Links, erscheinen unter dem Namen |

Sortierung: zuerst nach Rolle (Reihenfolge steht in `content/team/_index[_en|_de].md` unter `roles:`), dann
nach Nachname. Eine neue Rolle musst du dort in die Liste eintragen, sonst steht sie am Ende.

**Lehre** (`teaching`): `title` (Modulname), `semester`, `sws`, `description`, `image`, `link` (Modulhandbuch).

**Publikationen** (`publications`): Eine Datei pro Kategorie (`journal_en.md`, `conference[_en.md` …) mit `title` und
`order`. Der Text darunter ist eine nummerierte Liste:

Diese files werden durch das Skript ./bibtex_to_markdown.ts autogeneriert basierend auf dem Inhalt vom [bibfile](.content/publications/_publications.bib) file. Genauere Hinweise zum Hinzufügen findest Du im [README](./content/publications/__README.md) des Ordners. Das Skript ist Teil des Bau Prozesses. Manuelle Änderungen werden also immer beim Bau Überschrieben.

**Startseite** (`pages/home[_en|_de].md`): `title`, `heroTitle`, `heroSubtitle`, `heroImage`, `images` (Bildstreifen),
`logos` (Partnerlogos). Der Text darunter ist der Begrüßungstext.

---

## 6. Bilder und PDFs

1. Auf GitHub in den Ordner `public/images/…` gehen (z. B. `public/images/projects`; Ordner bei Bedarf neu anlegen,
   indem du beim Dateinamen `ordner/datei.jpg` eingibst).
2. **Add file → Upload files** und die Datei hochladen, **Commit changes**.
3. In der Markdown-Datei so verweisen: `images/projects/foto.jpg` (ohne `public/` davor).

Empfehlungen:

* Fotos **maximal 1600 Pixel breit**, Dateigröße unter 500 KB (sonst lädt die Seite langsam).
* Dateinamen ohne Leerzeichen und Umlaute, **am besten nur Kleinbuchstaben** – `Foto.JPG` und `foto.jpg` sind für
  den Server verschiedene Dateien!
* Logos mit weißem Hintergrund sind okay; Logos für dunkle Hintergründe (weiße Schrift) bitte nicht verwenden.
* PDFs nach `public/pdfs/`, Link im Text: `[Paper](pdfs/mein-paper.pdf)`.

---

## 7. YouTube-Videos einbetten

Den normalen YouTube-Link **allein in eine Zeile** schreiben, mit einer Leerzeile davor und danach:

```
Hier ist unser erstes Video:

https://www.youtube.com/watch?v=VIDEO_ID

Und hier geht der Text weiter.
```

Steht der Link mitten in einem Satz oder in einer Liste, bleibt er ein normaler Link.

---

## 8. Deutsch und Englisch

* Beide Sprachen haben **gleich benannte Dateien**: `content/en/projects/epi[_en|_de].md` ↔ `content/de/projects/epi[_en|_de].md`.
* Gibt es die deutsche Datei noch nicht, zeigt die Seite den **englischen Text** mit einem kleinen Hinweis –
  es verschwindet also nie etwas.
* Übersetzen: englische Datei öffnen, Inhalt kopieren, in `content/de/…` eine Datei mit gleichem Namen anlegen,
  einfügen und übersetzen. Feldnamen (`title:`, `description:`) **nicht** übersetzen, nur die Werte.
* Bilder und Links müssen nicht neu angelegt werden – einfach dieselben Pfade verwenden.

---

## 9. Etwas löschen oder verstecken

* **Löschen:** Datei öffnen → Papierkorb-Symbol (oben rechts) → Commit. (Auch in der anderen Sprache löschen!)
* **Nur verstecken:** Es gibt kein „Entwurf"-Feld. Am einfachsten die Datei umbenennen, so dass sie mit `_` beginnt
  (z. B. `_altes-projekt[_en|_de].md`) – dann wird sie nicht angezeigt.

---

## 10. Wenn etwas schiefgeht

Nach jedem Commit prüft GitHub automatisch die Datei und baut die Seite neu (Reiter **Actions**).

* **Grüner Haken:** alles gut, die Änderung ist live (ca. 2 Minuten).
* **Rotes Kreuz:** Es gibt einen Fehler. Klicke auf den Eintrag → **build** → im Protokoll steht in normaler Sprache, z. B.

  ```
  Content error in content/en/projects/epi[_en|_de].md
    - field "timespan": Invalid input: expected string, received number
  ```

  Das heißt: In dieser Datei, Feld `timespan`, stimmt etwas nicht. Datei korrigieren und erneut speichern.
  **Die bisherige Website bleibt die ganze Zeit unverändert online.**
* Meldung „**file … not found in /public**": Das Bild/PDF ist nicht hochgeladen oder falsch geschrieben
  (Groß-/Kleinschreibung beachten).

Typische Fehlerquellen: fehlendes Leerzeichen nach `:`, gelöschte `---`-Zeile, falsch eingerücktes `- ` in Listen,
Doppelpunkt im Titel ohne Anführungszeichen, Tab statt Leerzeichen.

---

## 11. Vorschau vor dem Veröffentlichen (optional)

Wer wirklich sehen möchte, wie es aussieht, bevor es live geht, kann auf dem eigenen Rechner testen
(Node.js 22 nötig):

```bash
git clone https://github.com/CoRoLab-Berlin/website.git
cd website
npm install
npm run dev
```

Dann im Browser `http://localhost:3000/en/` öffnen. Jede Änderung an einer Datei erscheint sofort.
`npm run build` prüft alle Inhalte, so wie es auch GitHub tut.

---

## 12. Für Entwickler (kurz)

* Next.js (App Router, statischer Export) + React + Tailwind 4. Seiten in `src/app/[lang]/…`, Komponenten in
  `src/components`, Content-Loader in `src/lib/content.ts`.
* Erlaubte Felder: `src/lib/schemas.ts` (zod). Neues Feld = dort ergänzen.
* Farben/Dark-/Light-Theme: `src/app/globals.css` (Tokens `--ink-*`, `--accent`, `--strong`, `--strong-alt`).
* Deploy: GitHub Action `.github/workflows/deploy.yml`, Base-Path `/website`.
  In den Repo-Einstellungen unter *Pages* muss die Quelle **GitHub Actions** sein.
