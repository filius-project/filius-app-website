---
locale: de
translationKey: filius-redesign-preview
slug: filius-redesign-preview
title: "Ein neues Gesicht für Filius: warum wir die Oberfläche neu denken"
summary: "Drei Designrichtungen, eine Entscheidung und ein paar feste Regeln: ein früher Blick auf die neue Oberfläche von Filius on iPad und die Gründe dahinter. Mit Leserumfrage."
publishedAt: 2026-12-11
kind: preview
topics:
  - Design
  - Oberfläche
  - Unterricht
  - Vorschau
readingMinutes: 8
featured: true
poll: redesign-2026
---

„Funktioniert super, sieht aber aus wie aus den 2000ern.“ So ungefähr lautete eine Rückmeldung, die uns in diesem Herbst erreicht hat. Sie war freundlich gemeint, und sie hatte recht.

Filius on iPad ist mit einem klaren Ziel entstanden: Was im Unterricht mit dem Java-Filius funktioniert, soll auf dem iPad genauso funktionieren. Deshalb haben wir für Version 1.0 bewusst vieles übernommen, was Lehrkräfte kennen: die Werkzeugleiste mit Hammer, Play und Stift, die fotorealistischen Gerätebilder, die Leiste am unteren Rand. Wer Filius kennt, findet sich sofort zurecht. Das bleibt richtig.

Gleichzeitig ist ein iPad kein Schul-PC mit Maus. Es wird mit dem Finger bedient, oft im Stehen am Tisch, manchmal im Hochformat neben einem Arbeitsblatt. Und Lernende vergleichen jede App unbewusst mit den Apps, die sie jeden Tag benutzen. Eine Oberfläche, die sich fremd anfühlt, kostet Aufmerksamkeit, die eigentlich dem Netzwerk gehören sollte.

![Die heutige Oberfläche von Filius on iPad 1.0 im Entwurfsmodus mit einem kleinen Netz aus zwei Notebooks, zwei Switches, einem Vermittlungsrechner und einem DNS-Server: Werkzeugleiste mit Symbolen oben, fotorealistische Geräte links, Infoleiste unten.](../../../assets/news/redesign/classic-design.webp)

_Heute: Filius on iPad 1.0 im Entwurfsmodus._

## Drei Richtungen statt einer Meinung

Bevor wir eine Zeile Code anfassen, haben wir drei bewusst unterschiedliche Richtungen als Entwürfe gestaltet. Alle drei zeigen dasselbe kleine Schulnetz mit zwei Teilnetzen, einem Router, einem Webserver und einem DNS-Server. So lassen sie sich ehrlich vergleichen.

### A · Glas

Die erste Richtung orientiert sich eng an der aktuellen Gestaltung von iPadOS. Werkzeuge schweben als halbtransparente Glasleisten über der Arbeitsfläche, die Geräteliste ist eine Seitenleiste, Einstellungen öffnen sich in einem Inspektor am rechten Rand. Die Fläche selbst bleibt ruhig: weiße Geräteplättchen, feine Kabel, sonst nichts.

![Entwurf A: schwebende Glasleisten, links die Geräteliste, rechts der Inspektor eines Routers mit seinen Schnittstellen.](../../../assets/news/redesign/direction-a-glass.webp)

_Entwurf A · Glas._

### B · Klassenzimmer

Die zweite Richtung kommt aus dem Klassenraum: Karopapier als Hintergrund, kräftig farbige Geräte wie Aufkleber, ein Dock am unteren Rand und kleine Tipps direkt im Formular, etwa dass das Gateway die Adresse des Routers ist. Sie ist die freundlichste der drei und erklärt am meisten von selbst.

![Entwurf B: Karopapier, farbige Geräte, darunter ein Dock; rechts eine Karte mit Eingabefeldern und einem gelben Tipp zum Gateway.](../../../assets/news/redesign/direction-b-classroom.webp)

_Entwurf B · Klassenzimmer._

### C · Schichtenlinse

Die dritte Richtung stellt eine didaktische Idee in den Mittelpunkt. Eine Linse am unteren Rand blendet die Schichten von L1 bis L7 ein: Kabel, MAC, IP, Ports, Anwendungen. Mit der IP-Linse werden Teilnetze zu farbigen Zonen, und man sieht sofort, dass der Router als einziges Gerät in zwei Netzen steht.

![Entwurf C: zwei farbige Zonen für Netz A und Netz B, Geräte mit kleinen Schichtmarken, unten die Linse mit L1 Kabel bis L7 Apps.](../../../assets/news/redesign/direction-c-layer-lens.webp)

_Entwurf C · Schichtenlinse._

## Wofür wir uns entschieden haben

Am Ende haben wir keine der drei Richtungen eins zu eins übernommen, sondern kombiniert: **die Glasoptik von A als Grundlage und die Schichtenlinse aus C als zuschaltbare Lernansicht.**

A hat gewonnen, weil sich die App damit auf dem iPad zu Hause anfühlt. Bedienelemente stehen dort, wo man sie aus anderen Apps erwartet, und die Arbeitsfläche gehört dem Netzwerk. Das ist im Unterricht wichtiger als jede Verzierung.

C hat gewonnen, weil die Linse etwas zeigt, das man sonst nur erklären kann. Sie ist aber kein Muss. In der Grundeinstellung ist sie aus, und die Oberfläche sieht aus wie A. Wer über Teilnetze oder Ports sprechen will, schaltet die passende Schicht ein.

![Gewählte Richtung: Glasleisten wie in A, dazu die IP-Linse aus C mit zwei farbigen Netzzonen. Die Linse lässt sich unten über „Aus“ abschalten.](../../../assets/news/redesign/chosen-design-ip-lens.webp)

_Entwurf: Glasoptik mit eingeschalteter IP-Linse._

B hat uns viel beigebracht, ist aber nicht die Grundlage geworden. Die farbigen Geräte sind sympathisch, nur brauchen wir die Farbe für etwas anderes: In der Linse stehen Farben für Schichten und Netze. Wenn ein Router gleichzeitig orange ist, weil er ein Router ist, und orange, weil er auf Schicht 3 arbeitet, verwirrt das mehr, als es hilft. Die Idee der kleinen Tipps im Formular nehmen wir trotzdem mit.

## Pakete, die man lesen kann

Die zweite große Änderung betrifft den Simulationsmodus. Statt einer langen Tabelle zeigt eine Zeitleiste jedes Paket als farbigen Strich, eingefärbt nach Schicht. Tippt man ein Paket an, öffnet es sich wie ein Satz ineinanderliegender Umschläge: Ethernet-Rahmen, darin das IP-Paket, darin das TCP-Segment, darin die HTTP-Anfrage.

![Entwurf Simulation: oben das Netz mit einem Paket unterwegs, unten die farbige Zeitleiste und Paket 14 als verschachtelte Umschläge von Ethernet bis HTTP.](../../../assets/news/redesign/chosen-simulate-timeline.webp)

_Entwurf: Zeitleiste und Paket als Umschläge._

Das ist genau die Vorstellung, die wir im Unterricht an die Tafel malen. Jetzt steht sie direkt neben dem echten Datenverkehr.

## Ein Rechner, der sich wie ein Rechner anfühlt

Öffnet man im Simulationsmodus einen Rechner, sah man bisher ein Fenster mit Symbolen. Künftig erscheint ein vertrauter Desktop mit Menüleiste, Dock und Dateien. Das Terminal ist ein Fenster wie auf jedem Computer, und Anwendungen wie Webserver oder DNS-Server installiert man aus einer „Software“-App, die an einen App-Store erinnert.

![Entwurf Rechner-Desktop: Menüleiste, Terminal mit ipconfig und ping, Dateien auf dem Schreibtisch und ein Dock mit beschrifteten Programmen.](../../../assets/news/redesign/chosen-computer-desktop.webp)

_Entwurf: der Desktop eines simulierten Rechners._

![Entwurf Software-App: Kategorien links, rechts Server zum Installieren wie Webserver, DNS-Server, DHCP-Server und Firewall.](../../../assets/news/redesign/chosen-software-app.webp)

_Entwurf: Programme installieren über die Software-App._

Der Gedanke dahinter: Lernende sollen nicht erst lernen müssen, wie Filius funktioniert, sondern sofort üben können, wie ein Rechner im Netz funktioniert.

## Regeln, die für jeden Bildschirm gelten

Ein paar Entscheidungen haben wir früh festgelegt, damit sie nicht bei jedem Bildschirm neu diskutiert werden:

- **Jedes Symbol hat eine Beschriftung.** Auf einem Touchscreen gibt es kein Darüberfahren mit der Maus, also auch keine Tooltips. Ein Symbol ohne Text ist ein Rätsel.
- **Die klassische Oberfläche bleibt.** Unter Einstellungen > Darstellung lässt sich jederzeit zur Oberfläche von Version 1.0 zurückschalten. Niemand muss ein laufendes Schuljahr umstellen, nur weil es ein Update gibt.
- **Projekte bleiben kompatibel.** Die neue Oberfläche ändert, wie Filius aussieht, nicht, was ein Projekt enthält.
- **Die Linse ist optional.** Sie ist ein Werkzeug für bestimmte Unterrichtsmomente, keine Pflicht.
- **Barrierefreiheit gehört dazu.** Kontraste, VoiceOver, größere Schrift und ein kompaktes Layout für geteilte Bildschirme sind Teil der Arbeit, kein Nachtrag.

## Wie es weitergeht

Die Bilder oben sind Entwürfe. Die ersten Bausteine laufen aber bereits in einer internen Testversion: die neue Arbeitsfläche mit Glasleisten, beschrifteten Werkzeugen und farbig umrandeten Geräten, der Inspektor für die Gerätekonfiguration und der Schalter zurück zur klassischen Ansicht. Hier dasselbe Projekt wie im Bild ganz oben, nur in der neuen Oberfläche:

![Echte Testversion: dasselbe Netz mit zwei Notebooks, zwei Switches, einem Vermittlungsrechner und einem DNS-Server, jetzt mit Glasleisten oben und links und beschrifteten Werkzeugen.](../../../assets/news/redesign/testbuild-glass-design.webp)

_Interne Testversion: die neue Arbeitsfläche._

![Echte Testversion: rechts der Inspektor für Notebook 1.10 mit IP-Adresse, Subnetzmaske, Gateway und DNS-Server.](../../../assets/news/redesign/testbuild-glass-inspector.webp)

_Interne Testversion: Gerätekonfiguration im Inspektor._

Die neue Oberfläche kommt nicht mit der ersten Version im App Store, sondern mit einem späteren Update. Linse, Zeitleiste und Desktop folgen Schritt für Schritt. Einen Termin nennen wir erst, wenn wir ihn halten können.

Bis dahin interessiert uns vor allem deine Meinung. Welche Richtung hättest du gewählt? Die Abstimmung unten ist anonym, und wer Lust auf mehr hat, schreibt uns über das [Kontaktformular](/support/).
