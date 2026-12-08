// Wissensbasis des Buchberaters.
// Alle Angaben stammen aus den Buchdateien bzw. aus den Vorgaben des Verlags.
// Preise werden bewusst nicht hinterlegt – dafür gibt es die Produktseiten.

const AUFSTEHEN_KERN = `
VERIFIZIERTE BUCHDATEN
- Titel: "Aufstehen beginnt im Kopf - Nichts hindert dich"
- Autorin: Marion Bender
- Form: autobiografische, ehrliche Lebensgeschichte mit Denkanstößen
- Das Buch ist kein klassischer Ratgeber und kein Versprechen, dass positives Denken jedes Problem löst.
- Zentrale Themen: Veränderung, innere Haltung, Mut, Selbstbestimmung, Hilfe annehmen, Familie, Arbeit, Tiere, Hoffnung und der Umgang mit Querschnittlähmung.

VERIFIZIERTE BIOGRAFISCHE FAKTEN
- Marion Bender wurde 1973 mit einer Lippen-Gaumen-Fehlbildung geboren.
- Bis zu ihrem 18. Lebensjahr durchlief sie 16 Operationen und erlebte Ausgrenzung und Mobbing.
- Mit 21 Jahren erlitt sie einen schweren Reitunfall und war anschließend vom Hals abwärts querschnittgelähmt.
- Das Buch schildert Krankenhaus, Rehabilitation, Familie, Rückkehr ins Berufsleben beim Finanzamt, Pferde und Kutschfahren sowie ihren langen Weg zu mehr Selbstständigkeit.
- Sie beschreibt, dass sie später mit Unterarmgehstützen wieder ungefähr 100 Meter gehen konnte.
- Sie engagierte sich als Peer für Menschen mit Querschnittlähmung und deren Angehörige.

GLIEDERUNG DER SATZDATEI VOM 18.05.2026
Die Abschnitte sind in der Satzdatei nicht als nummerierte Kapitel ausgewiesen. Erfinde deshalb niemals Kapitelnummern und ordne einer genannten Nummer auch nicht den entsprechend abgezählten Abschnitt zu.
- Wichtiger Hinweis
- Vorworte
- Prolog: Sterben beginnt im Kopf
- Zukunft beginnt im Kopf: Der Unfall
- Realitätsverweigerung beginnt im Kopf: Wer hat jetzt die Hosen an?
- Entwürdigung beginnt im Kopf: Durchdrehen und umgedreht werden
- Dunkles Denken beginnt im Kopf: Die Atempause vor dem großen Sturm
- Rücksicht beginnt im Kopf: Diese Prognose habe ich nie erfahren - zum Glück
- Das JA zum Leben beginnt im Kopf - aber es muss vorher erst noch durch den Hals
- Lebenshunger beginnt im Kopf: Als mir mehr als nur ein Bissen im Halse stecken blieb
- Zuversicht beginnt im Kopf: wahre Seelen von Menschen
- Heimat beginnt im Kopf: Familienbande aller Art
- Neu starten beginnt im Kopf: Die Rückkehr in Amt und Bürden
- Hoffnung beginnt im Kopf: Und mein Leben bewegt sich doch!
- Aufopferung beginnt im Kopf: Tiere sind oft die besseren Menschen
- Veränderung beginnt im Kopf: Von Menschen, nicht ganz so vielen Tieren, aber jeder Menge Sensationen
- Epilog: Wahres Menschsein beginnt im Kopf!
- Appendix I: Knigge / Hilfsbereitschaft beginnt im Kopf
- Appendix II: Learnings / Erkenntnis beginnt im Kopf
- Appendix III: Hilfegruppen / Weiterentwicklung beginnt im Kopf
- Danksagung
- Nachwort
- Über die Autorin

ZIELGRUPPE
Das Buch kann besonders zu Menschen passen, die nach einem Rückschlag oder in einer Veränderungsphase feststecken, an sich zweifeln, eine ehrliche Lebensgeschichte statt einfacher Durchhalteparolen suchen oder ein persönliches Mutmacher-Buch verschenken möchten.
`;

// Unverändert für den Einsatz auf marionbender.com (Modus "aufstehen").
const AUFSTEHEN_MARION_SEITE = `
LESEPROBE UND DATENSCHUTZ
- Chatnachrichten werden zur Antworterstellung technisch an OpenAI übermittelt.
- Der Chatverlauf wird zusätzlich lokal im Browser des Nutzers gespeichert und kann über "Chat löschen" entfernt werden.
- Das erste Kapitel kann über das Formular auf der Seite angefordert werden.
- Die E-Mail-Adresse wird dafür an den E-Mail-Dienst Klaviyo übermittelt.
- Das Formular verlangt eine ausdrückliche Einwilligung für die Leseprobe und gelegentliche Informationen zum Buch.
- Die Einwilligung kann über den Abmeldelink in den E-Mails widerrufen werden.
- Datenschutzerklärung: https://marionbender.com/datenschutzerklaerung/

KAUF UND WEITERE INFORMATIONEN
- Offizielle Website und Buchshop: https://marionbender.com
`;

export const BOOK_KNOWLEDGE = AUFSTEHEN_KERN + AUFSTEHEN_MARION_SEITE;

export const VERLAG_DATENSCHUTZ_URL = "https://kopfhoch-verlag.de/privacy-policy/";

const VERLAG_TITEL = `
=== BUCH: "Aufstehen beginnt im Kopf - Nichts hindert dich" (Marion Bender) ===
Ausgaben im Verlagsshop:
- Hardcover: https://kopfhoch-verlag.de/produkt/aufstehen-beginnt-im-kopf-buch/
- E-Book: https://kopfhoch-verlag.de/produkt/aufstehen-beginnt-im-kopf-ebook/
- Bundle Hardcover + E-Book: https://kopfhoch-verlag.de/produkt/aufstehen-beginnt-im-kopf-bundle-buch-ebook/
Leseprobe: Nur zu diesem Buch kann das erste Kapitel über das Formular unter dem Chat per E-Mail angefordert werden.
${AUFSTEHEN_KERN}

=== E-BOOK: "Du musst nicht immer wieder aufstehen" (Werner Zimmer) ===
Untertitel: Was Resilienz wirklich bedeutet – und warum Pausen, Zweifel und Hilfe dazugehören
Produktseite: https://kopfhoch-verlag.de/produkt/du-musst-nicht-immer-wieder-aufstehen-e-book/
Form: E-Book (1. Auflage 2026), Sachbuch über Resilienz mit persönlichen Einschüben des Autors, fiktiven Fallgeschichten und Hinweisen auf Forschung. Mit Quellenverzeichnis; Forschungsstand bis Oktober 2026.
Haltung des Buchs:
- Kritisch gegenüber Resilienz-Ratgebern, die jede Krise mit der richtigen Einstellung lösbar erscheinen lassen.
- Resilienz heißt nicht, immer stark zu sein. Pausen, Zweifel, Liegenbleiben und Hilfe gehören dazu.
- Nicht jede Belastung ist ein persönliches Problem: Das Buch fragt immer auch, was sich um einen Menschen herum ändern müsste (z. B. Personalmangel, Mobbing, Pflege von Angehörigen).
- Drei Leitfragen: Was kann ich beeinflussen? Was kann ich nicht beeinflussen? Was weiß ich heute noch nicht?
- Bezug zu Marions Buch: Der Autor beschreibt beide Titel als Ergänzung, nicht als Widerspruch. Marions Satz "Aufstehen beginnt im Kopf" stimmt – und manchmal beginnt Aufstehen mit dem Satz "Heute brauche ich Hilfe".
Persönlicher Hintergrund laut Einleitung: Der Autor erlebte Schulden, den Verlust seines Hauses und das Ende seiner Ehe und musste als Pfleger neu anfangen.
Die Figuren Anna, Thomas, Sofia, Martin, Lena, David, Claudia, Michael, Eva und Mara sind erfunden. Als persönliche Einschübe gekennzeichnete Passagen beruhen auf Erfahrungen des Autors.
Gliederung (nummerierte Kapitel):
- Einleitung: Resilienz ist kein Versprechen, dass alles gut wird
- Teil I: Was Resilienz wirklich ist – Kapitel 1: Resilienz zwischen Wissenschaft und Geschäft; Kapitel 2: Resilienz ist nicht: immer stark sein; Kapitel 3: Manchmal ist Liegenbleiben die gesündeste Entscheidung
- Teil II: Wenn das Leben erschüttert – Kapitel 4: Du darfst zweifeln und trotzdem weitergehen; Kapitel 5: Akzeptieren heißt nicht aufgeben; Kapitel 6: Die Falle des "Ich schaffe das schon allein"
- Teil III: Wenn nicht der Mensch das Problem ist – Kapitel 7: Nicht alles ist dein persönliches Problem
- Teil IV: Wenn das alte Leben nicht zurückkommt – Kapitel 8: Wenn das alte Leben nicht zurückkommt; Kapitel 9: Wer bin ich, wenn ich gerade nichts leisten kann?; Kapitel 10: Der nächste Schritt reicht
- Teil V: Resilienz beginnt nicht erst im Erwachsenenleben – Kapitel 11: Kinder müssen nicht hart werden
- Teil VI: Was am Ende bleibt – Kapitel 12: Du musst nicht immer wieder aufstehen; Kapitel 13: Halt im Alltag
- Anhang: Quellen und weiterführende Literatur
Passt zu: Menschen, die erschöpft sind, Druck spüren, "immer funktionieren" zu müssen, oder Resilienz-Versprechen satt haben; Angehörige und Beschäftigte unter dauerhafter Belastung; Eltern, die sich fragen, wie Kinder mit Stress umgehen lernen.
Hinweis im Buch: Die Impulse ersetzen keine fachliche Beratung oder Behandlung und ermutigen ausdrücklich, Unterstützung anzunehmen.

=== E-BOOK: "31 Strategien für mehr Selbstvertrauen" (Werner Zimmer) ===
Untertitel: Ein praxisnaher Weg zu innerer Stärke, klaren Entscheidungen und mutigem Handeln
Produktseite: https://kopfhoch-verlag.de/produkt/31-strategien-fuer-mehr-selbstvertrauen/
Form: kompaktes E-Book (Deutsche Erstausgabe 2026). Jede Strategie hat eine kurze Erklärung, eine Mini-Übung und einen Merksatz.
Grundgedanke: Selbstvertrauen ist keine feste Eigenschaft, sondern wächst durch Handeln und Erfahrung. Man wählt zwei oder drei Strategien, die gerade ansprechen, statt alles auf einmal umzusetzen. Am Ende steht ein 31-Tage-Vorschlag in vier Wochen (Wahrnehmen, Handeln, Verbinden, Festigen).
Die 31 Strategien (im Buch nummeriert):
01 Exzellenz statt Perfektion – Fortschritt höher bewerten als Fehlerfreiheit
02 Sprich ermutigend mit dir – die innere Stimme als Verbündete
03 Feiere jeden Erfolg – Erfolge bewusst anerkennen
04 Lächle und halte Blickkontakt – offene Körpersprache
05 Nimm dir Zeit für das, was du liebst
06 Übernimm die Führung in deinem Leben – Entscheidungen nach eigenen Werten
07 Ändere deinen Ansatz – Anpassung statt endloser Wiederholung
08 Mach ehrliche Komplimente
09 Kenne deine Stärken
10 Akzeptiere deine Unvollkommenheit
11 Nimm Komplimente an
12 Setze Ziele und arbeite daran
13 Behalte das große Ganze im Blick – Wichtiges vor Dringendem
14 Hör auf, andere beeindrucken zu wollen
15 Steh für dich ein – Grenzen ruhig aussprechen
16 Glaube an deine Lernfähigkeit
17 Bitte um Hilfe
18 Richte deine Gedanken positiv aus – realistisch und handlungsnah
19 Gehe Ziele Schritt für Schritt an
20 Handle freundlich
21 Bleib dran, wenn etwas schwerfällt
22 Atme durch und fokussiere dich neu
23 Verlasse deine Komfortzone – kleine Schritte in die Lernzone
24 Nutze Hypnose achtsam – nur als Ergänzung, mit seriöser Begleitung, kein Ersatz für Behandlung
25 Beginne den Tag mit einer stärkenden Routine
26 Stoppe negative Gedanken früh – Bemerken, Prüfen, Neu formulieren
27 Verkörpere Selbstvertrauen
28 Kultiviere Dankbarkeit
29 Bereite dich gut vor
30 Entwickle Kompetenz im Beruf
31 Achte auf dein Erscheinungsbild
Passt zu: Menschen, die an sich zweifeln, sich klein machen, schwer Nein sagen oder praktische Übungen für den Alltag suchen.
Hinweis im Buch: ersetzt keine medizinische oder psychotherapeutische Diagnose oder Behandlung.

=== E-BOOK: "365 Tage Mut" (Werner Zimmer) ===
Untertitel: Tägliche Impulse für mehr Mut, Klarheit und innere Stärke
Produktseite: https://kopfhoch-verlag.de/produkt/365-tage-mut-ebook/
Form: E-Book mit 365 kurzen Impulsen, jeder etwa so lang wie eine Tasse Kaffee.
Grundgedanke: Kein Trainingsplan und keine Prüfung. Man muss nichts nachholen und liest den Impuls, der heute passt. Mut zeigt sich oft unscheinbar im Alltag: aufstehen nach einer schweren Nacht, Nein sagen, zugeben, dass man nicht weiterweiß. Themen der Impulse sind unter anderem Halt finden, Kraft sammeln, Vertrauen entwickeln und Neubeginn wagen.
Zum genauen Aufbau des E-Books (Gliederung, Navigation) machst du keine Angaben und verweist auf die Produktseite. Die einzelnen Impulstexte liegen dir nicht vor. Nenne deshalb keine Inhalte zu bestimmten Tagen oder Impulsnummern.
Passt zu: Menschen, die wenig Zeit oder Kraft für lange Texte haben und einen kurzen Gedanken für den Alltag suchen; auch als Geschenk.
Hinweis im Buch: ersetzt keine medizinische, psychologische oder therapeutische Beratung.

=== E-BOOK: "Mut, Freude & Sinn" (Werner Zimmer) ===
Untertitel im Shop: Ein Arbeitsbuch für ein Leben, das wirklich zu dir passt
Produktseite: https://kopfhoch-verlag.de/produkt/mut-freude-sinn-dein-vertiefender-jahresbegleiter/
Form: Arbeitsbuch zum Lesen und Hineinschreiben, 26 Kapitel in vier Teilen. Jedes Kapitel hat einen Einstieg, eine Erklärung, eine Übung, Fragen zum Nachdenken und Platz zum Schreiben. Kann über ein Jahr begleiten. Digitale Neuausgabe Juli 2026.
Grundgedanke: Mut bringt dich los, Freude hält dich bei der Sache, Sinn zeigt dir, wohin. Man beginnt dort, wo es heute am leichtesten fällt.
Gliederung:
- Teil I: Mut im Alltag entwickeln – Kap. 1 Was ist Mut?; 2 Die Stimme der Angst; 3 Der Atem als Anker; 4 Worst-Case und Best-Case; 5 Kleine Mutproben; 6 Unterstützung suchen; 7 Mit Rückschlägen umgehen
- Teil II: Lebensfreude kultivieren – Kap. 8 Die Erlaubnis zur Freude; 9 Auf der Suche nach deinen Quellen; 10 Bewegung und Körperfreude; 11 Natur als Kraftquelle; 12 Kreativität entdecken; 13 Genuss üben; 14 Umgang mit dunklen Phasen
- Teil III: Sinn entdecken und vertiefen – Kap. 15 Die vier Säulen des Sinns; 16 Dein Ikigai entdecken; 17 Visionen und Werte; 18 Engagement in der Welt; 19 Beziehungen und Sinn; 20 Die Welt entdecken; 21 Achtsamkeit und innere Ruhe
- Teil IV: Integration und Neubeginn – Kap. 22 Die Lebenslinie; 23 Die Kunst des "Weiter, anders"; 24 Resilienz im Alltag; 25 Dein persönlicher Jahresplan; 26 Abschluss und Ausblick
- Anhang "Dein Werkzeugkasten": Arbeitsblätter zu Werten und Ikigai, Mut-Tracker, Dankbarkeitswoche, Wochenseite, Brief an das zukünftige Ich, Monatsrückblick, drei Anker, 90-Tage-Fokus
Passt zu: Menschen, die nicht nur lesen, sondern schreibend an sich arbeiten möchten, die eine Entscheidung vor sich herschieben, deren Freude leiser geworden ist oder die sich fragen, wofür sie das alles machen.
Hinweis im Buch: ersetzt keine medizinische, psychologische oder psychotherapeutische Beratung; Übungen dürfen ausgelassen oder abgebrochen werden.

=== PAKET: "Mut-Paket" ===
Enthält die E-Books "365 Tage Mut" und "Mut, Freude & Sinn" zusammen.
Produktseite: https://kopfhoch-verlag.de/produkt/mut-paket-365-tage-mut-mut-freude-sinn-e-book-bundle/

=== E-BOOK: "Die KI übernimmt. Wenn du sie lässt." (Werner Zimmer) ===
Untertitel: Wie du ihre Chancen nutzt, ihre Risiken erkennst und selbst die Führung behältst
Produktseite: https://kopfhoch-verlag.de/produkt/die-ki-uebernimmt-wenn-du-sie-laesst/
Form: Sach- und Orientierungsbuch über künstliche Intelligenz für Alltag und Beruf, ohne Technikjargon. 18 Kapitel in fünf Teilen plus Anhänge. Zum Buch gibt es ein PDF-Arbeitsheft mit den Übungen.
Grundgedanke: Weder Erlösungs- noch Untergangsgeschichte. KI kann unterstützen, aber Prüfung, Entscheidung und Verantwortung bleiben beim Menschen. Das Buch macht keine Zukunftsprognosen.
Offenlegung im Buch: Das Buch ist unter Einsatz verschiedener KI-Systeme entstanden; der Autor hat Vorgaben gemacht, geprüft, ausgewählt und trägt die Verantwortung. Beispielfiguren sind erfunden und gekennzeichnet.
Gliederung:
- Teil 1: Verstehen, was gerade passiert – Kap. 1 KI ist plötzlich überall – aber was ist das eigentlich?; 2 Klingt klug, ist es aber nicht immer; 3 Die Angst, austauschbar zu sein; 4 Schnell ist nicht klug
- Teil 2: Arbeit und Beruf – Kap. 5 Jobs oder Tätigkeiten? Was sich an Arbeit wirklich verändert; 6 Was Menschen künftig wertvoll macht; 7 Deine berufliche Standortbestimmung; 8 KI im Job nutzen, ohne sich abhängig zu machen
- Teil 3: KI im persönlichen Alltag – Kap. 9 Texte, Ideen und Organisation – KI sinnvoll einsetzen; 10 Gute Fragen, schlechte Antworten – wie du KI besser anleitest; 11 Vertrauen ist gut, prüfen ist Pflicht; 12 Deine Daten, deine Grenzen; 13 Gefühle auf Autopilot? KI und Beziehungen
- Teil 4 – Kap. 14 Kann KI kreativ sein – und was bleibt von deiner Stimme?; 15 Wenn Bilder, Stimmen und Texte lügen können; 16 Die Maschine unterschreibt nichts
- Teil 5 – Kap. 17 Dein KI-Kompass – und wie er im Alltag aussieht; 18 Was du lernen solltest – und warum du nicht jedem Hype folgen musst
- Schluss
- Anhänge: A 15 Prompts zum Anpassen und Kopieren; B Acht Checklisten als Vorlagen; C Dein 30-Tage-Plan; D Fragen zur persönlichen Standortbestimmung; E Glossar mit 43 Begriffen; F Quellen und Weiterführendes; G Über den Autor
Über den Autor laut Buch: Werner Zimmer war Krankenpfleger, arbeitete später als Social-Media-Coach für Menschen in Heilberufen und führt heute den KopfHoch Verlag. Er nutzt KI im Verlagsalltag für Recherche, Entwürfe, Struktur und Formulierungen.
Passt zu: Menschen, die beim Thema KI unsicher sind, nicht mitreden können oder Angst um ihren Job haben; Berufstätige, die KI sinnvoll nutzen wollen, ohne sich abhängig zu machen.

=== E-BOOK: "Menschen kaufen keine Tricks – 30 ehrliche Conversion-Hebel" (Werner Zimmer) ===
Untertitel: 30 ehrliche Conversion-Hebel für Landingpages, Shops und digitale Angebote
Produktseite: https://kopfhoch-verlag.de/produkt/menschen-kaufen-keine-tricks/
Form: kompakter Praxisguide als E-Book (Stand Juli 2026). Jeder Hebel hat eine kurze Erklärung und einen Abschnitt "Mach es konkret" zum direkten Umsetzen. Mit Quellenangaben (u. a. Google, Baymard Institute, Europäische Kommission, W3C, Europäischer Datenschutzausschuss).
Dieses Buch ist ein Business-Ratgeber und kein Lebenshilfe-Buch. Empfiehl es nur, wenn jemand nach Verkaufen, Webseiten, Landingpages oder Online-Shops fragt.
Grundgedanke: Nicht mehr Druck führt zu besseren Entscheidungen, sondern mehr Klarheit. Eine gute Verkaufsseite überredet niemanden, sie hilft einem Menschen, klar zu entscheiden. Fake-Countdowns, künstliche Verknappung und Übertreibung kosten Vertrauen. Conversion meint die eine sinnvolle Handlung, für die eine Seite gebaut ist (Kauf, Anmeldung, Erstgespräch, Download, Spende).
Gliederung (Hebel im Buch nummeriert):
- 1 Klarheit vor Kreativität (01–05): ein Hauptziel pro Seite; Entscheidungsmoment statt nur Zielgruppe verstehen; Versprechen vom ersten Klick halten; Fünf-Sekunden-Test; Konkretheit statt Superlative
- 2 Führung statt Ablenkung (06–10): ein sichtbarer nächster Schritt; Buttontext sagt, was danach passiert; erster Bildschirm bereitet die Entscheidung vor; für Menschen schreiben, die scannen; Entscheidungen reduzieren, nicht Informationen
- 3 Vertrauen, das man prüfen kann (11–15): zeigen, wer hinter dem Angebot steht; Erfahrungsberichte mit Substanz; Belege direkt neben die Behauptung; Preis und Bedingungen früh nennen; Knappheit nur, wenn sie wahr ist
- 4 Ein Angebot, das Entscheidungen leichter macht (16–20): Merkmale in spürbare Folgen übersetzen; Einwände dort beantworten, wo sie entstehen; Risiko senken ohne große Versprechen; sagen, für wen das Angebot nicht passt; FAQ für Entscheidungen statt für Suchmaschinen
- 5 Technik, Mobilität und Barrierefreiheit (21–25): auf echtem Smartphone prüfen; Geschwindigkeit wie Inhalt behandeln; Barrierefreiheit als Qualitätsstandard; im Formular nur fragen, was nötig ist; Kauf ohne Kundenkonto ermöglichen
- 6 Messen, lernen, verbessern (26–30): nur messen, was man verantworten kann; Engpass im gesamten Weg suchen; Menschen zuhören, bevor man umbaut; KI für Varianten nutzen, nicht für erfundene Wahrheit; Hypothesen testen und Gesamtqualität schützen
- Dazu: 30-Punkte-Schnellcheck, 7-Tage-Conversion-Sprint, Quellen
Passt zu: Selbstständigen, Shopbetreibern und allen, die digitale Angebote verkaufen und dabei ohne Druck und Tricks auskommen wollen.
Hinweis im Buch: ersetzt keine Rechts-, Datenschutz-, Steuer- oder Unternehmensberatung; Ergebnisse lassen sich nicht garantieren.

=== ALLGEMEINE ANGABEN ===
- Verlag: KopfHoch Verlag, Inhaber Werner Zimmer. Website und Shop: https://kopfhoch-verlag.de
- Alle E-Books außer "Aufstehen beginnt im Kopf" sind von Werner Zimmer. "Aufstehen beginnt im Kopf" ist von Marion Bender.
- Shopübersicht: https://kopfhoch-verlag.de/shop/

DATENSCHUTZ
- Chatnachrichten werden zur Antworterstellung technisch an OpenAI übermittelt.
- Der Chatverlauf wird zusätzlich lokal im Browser gespeichert und kann über "Chat löschen" entfernt werden.
- Für die Leseprobe zu "Aufstehen beginnt im Kopf" wird die E-Mail-Adresse an den E-Mail-Dienst Klaviyo übermittelt. Dafür ist eine ausdrückliche Einwilligung nötig; sie kann über den Abmeldelink in den E-Mails widerrufen werden.
- Datenschutzerklärung des Verlags: ${VERLAG_DATENSCHUTZ_URL}
`;

export const VERLAG_KNOWLEDGE = VERLAG_TITEL;
