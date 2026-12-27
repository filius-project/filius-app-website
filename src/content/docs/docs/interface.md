---
title: Oberfläche und Bedienelemente
description: Die Oberfläche von Version 2.1 mit Leisten, Modi, Arbeitsfläche, Schichtenlupe, Inspektor und Rechneransicht.
sidebar:
  order: 3
---

Diese Seite erklärt die sichtbaren Elemente von **Filius on iPad 2.1**. Die Bezeichnungen beziehen sich auf ein iPad-Fenster in voller Größe. In Split View oder bei schmalem Fenster stapeln sich die Leisten, und manche Befehle wandern in Menüs.

<img class="doc-screenshot doc-screenshot--portrait" src="/docs-assets/v2/de/ip-lens.jpg" alt="Filius on iPad 2.1 mit Modusumschalter oben, Geräteleiste links und IP-Lupe, die jedes Netz in einer eigenen Farbe zeigt" loading="eager">

Jede Schaltfläche trägt unter ihrem Symbol eine Beschriftung, weil es auf dem iPad keine Hover-Hinweise gibt.

## Obere Leiste

Die obere Leiste schwebt über der Arbeitsfläche und hat drei Teile.

**Projekt (links).** **Geräte** blendet die Geräteleiste ein oder aus. Daneben stehen Projektname und Anzahl der Geräte. Während einer Simulation steht dort stattdessen die Simulationsuhr.

**Modusumschalter (Mitte).** Er wechselt zwischen den drei Modi:

| Modus             | Wofür                                                                            |
| ----------------- | -------------------------------------------------------------------------------- |
| **Entwurf**       | Geräte platzieren, Kabel ziehen und Netzwerkeinstellungen bearbeiten.            |
| **Simulieren**    | Startet die Simulation. Virtuelle Rechner und ihre Anwendungen werden bedienbar. |
| **Dokumentieren** | Ergänzt Texte und Rechtecke im Diagramm und exportiert es als Bild oder PDF.     |

**Werkzeuge (rechts).** Die Schaltflächen wechseln mit dem Modus:

- Im **Entwurf**: **Löschen**, **Rückgängig**, **Wiederholen** und **Zoom**. Zoom zeigt den aktuellen Maßstab; ein Tippen stellt 100 % wieder her.
- Beim **Simulieren**: **Pause**, **Tempo**, **Zurücksetzen**, **Datenaustausch** und **Pakete verwerfen**.
- Immer: **Teilen** und **Mehr**.

### Das Menü „Mehr“

**Mehr** (`•••`) enthält:

- **Neu**, **Öffnen** und **Speichern**,
- **Exportieren**: Filius-Projekt (`.fls`), Bild (PNG), PDF-Dokument oder den Detailbericht,
- den experimentellen Protokoll-Baukasten, wenn er in den Einstellungen aktiviert ist,
- **Hell oder dunkel**: Automatisch, Hell oder Dunkel,
- das **Handbuch**, das auch ohne Internet funktioniert,
- **Einstellungen**, **Hilfe** und **Information**.

### Simulationstempo

**Tempo** bestimmt in Prozent die virtuelle Zeit und die Verzögerung pro Verbindung. Eine niedrige Einstellung macht Paketfolgen leichter beobachtbar; eine hohe Einstellung lässt längere Abläufe schneller enden. Es verändert **nicht** die Geschwindigkeit des echten WLANs oder Internets.

:::tip
Für eine Paketbesprechung im Unterricht zuerst langsam simulieren. Wenn die Konfiguration funktioniert, kann das Tempo erhöht werden.
:::

## Geräteleiste und Werkzeugleiste

Die Geräteleiste links enthält Rechner, Notebook, Switch, Vermittlungsrechner, Gateway und Remote Link. Ziehe ein Gerät auf die Arbeitsfläche, oder tippe es an und dann auf die Arbeitsfläche.

Die kleine Werkzeugleiste unten links wechselt zwischen **Auswählen** und **Kabel**. Alle Geräte sind unter [Geräte und Verbindungen](../devices/) beschrieben.

## Arbeitsfläche

Der große mittlere Bereich ist das Netzwerkdiagramm.

- Geräte lassen sich verschieben; Kabel bleiben dabei verbunden.
- Mit zwei Fingern zoomen. Auf einer freien Stelle ziehen, um den Ausschnitt zu verschieben.
- Linien stehen für Kabel zwischen Anschlüssen.
- Ein ausgewähltes Gerät erhält einen farbigen Rahmen.
- Ein Tippen auf eine freie Stelle hebt die Auswahl auf.
- Im Modus „Dokumentieren“ liegen Texte und Rechtecke über dem Netzwerk.

Eine klare Anordnung – Endgeräte außen, Switches mittig, Vermittlungsrechner zwischen Teilnetzen – erleichtert Erklärung und Fehlersuche.

## Schichtenlupe

Die Lupenleiste unten auf der Arbeitsfläche blendet jeweils eine Netzwerkschicht über dem Diagramm ein:

| Lupe             | Was du siehst                                                                               |
| ---------------- | ------------------------------------------------------------------------------------------- |
| **Aus**          | Das normale Diagramm.                                                                       |
| **L1 Kabel**     | Wie viele Anschlüsse jedes Geräts belegt sind.                                              |
| **L2 MAC**       | MAC-Adressen. Switches arbeiten auf dieser Schicht.                                         |
| **L3 IP**        | IP-Adressen. Jedes Netz erhält eine eigene Farbe; der Vermittlungsrechner liegt dazwischen. |
| **L4 Ports**     | Ports, auf denen Dienste warten.                                                            |
| **L7 Programme** | Installierte Anwendungen.                                                                   |

Oben rechts erscheint eine kurze Erklärung der gewählten Schicht. Ein kleines Abzeichen an jedem Gerät zeigt die höchste Schicht, auf der es arbeitet; Geräte, die die gewählte Schicht nicht erreichen, werden grau. In neuen Projekten ist die Lupe aus. Sie funktioniert in „Entwurf“ und „Simulieren“.

## Inspektor

Wähle im Entwurf ein Gerät aus, um rechts den Inspektor zu öffnen. Je nach Gerät zeigt er:

- Name und Gerätebeschriftung,
- Anschlüsse und deren Belegung,
- IPv4-Adresse und Subnetzmaske je Schnittstelle,
- Standardgateway und DHCP,
- weitere Schnittstellen, Routen und Weiterleitung beim Vermittlungsrechner,
- WAN- und LAN-Seite eines Gateways,
- Kopplungseinstellungen eines Remote Links.

Änderungen gelten sofort. Es gibt keine Schaltflächen zum Speichern oder Abbrechen; **Rückgängig** nimmt eine Änderung zurück.

## Rechneransicht

Tippe beim Simulieren auf einen Rechner oder ein Notebook, um seine Rechneransicht zu öffnen. Sie sieht aus wie ein Mac-Schreibtisch:

<img class="doc-screenshot doc-screenshot--portrait" src="/docs-assets/v2/de/desktop.jpg" alt="Rechneransicht eines Notebooks mit Menüleiste, Netzwerk-Widget, Dateien auf dem Schreibtisch und einem Dock mit beschrifteten Programmen" loading="lazy">

- Die Leiste oben zeigt Gerät und IP-Adresse und wechselt zwischen **Schreibtisch**, **Datenaustausch** und **Netzwerk**. **Fertig** schließt die Ansicht.
- Eine Menüleiste zeigt das aktive Programm.
- Ein Netzwerk-Widget auf dem Schreibtisch zeigt IP-Adresse, Subnetzmaske, Gateway und DNS-Server.
- Das **Dock** unten enthält die installierten Programme, die App **Software** und **Datenaustausch**.

Switches, Vermittlungsrechner und Gateways zeigen stattdessen Status, Schnittstellen, Weiterleitung oder NAT.

## Datenaustausch

Während einer Simulation öffnet **Datenaustausch** einen Bereich mit den Paketen eines Geräts:

<img class="doc-screenshot doc-screenshot--portrait" src="/docs-assets/v2/de/data-exchange.jpg" alt="Datenaustausch mit einer Zeitleiste von Paketen und einem ARP-Paket als verschachtelte Umschläge" loading="lazy">

- Oben links das Gerät wählen, oben rechts **Zeitleiste** oder **Liste**.
- Nach Schicht filtern (**Ethernet**, **IP**, **TCP · UDP**, **Anwendungen**) oder einen Filter eingeben, etwa `tcp 192.168.0.2:49152 <-> 192.168.0.3:80`.
- Auf die Zeitleiste tippen oder darauf entlangziehen, um ein Paket auszuwählen. Es öffnet sich als verschachtelte Umschläge: Ethernet-Frame, IP-Paket, TCP-Segment oder UDP-Datagramm und Anwendungsdaten.
- **Weg zeigen** hebt die Kabel hervor, über die das Paket lief.
- **Exportieren** speichert den Mitschnitt als Text. **Tabellen löschen** leert ihn.

Öffne den Datenaustausch nach `ping`-, DNS-, HTTP-, E-Mail- oder Client-Server-Versuchen, um nicht nur das Ergebnis, sondern auch den Weg durch das Netz zu erklären.

## Hilfe in der App

- **Was ist das?** Halte ein Gerät in der Geräteleiste, ein Werkzeug oder die Schichtenlupe gedrückt und wähle **Was ist das?**. Du bekommst eine kurze Erklärung mit einem Link zur passenden Stelle im Handbuch.
- **Handbuch:** Diese Dokumentation ist in der App enthalten und braucht kein Internet. Öffne sie über **Mehr › Handbuch**.
- **Tour:** Die Einführung führt an der echten Oberfläche vom ersten Rechner bis zum Ping, zum Datenaustausch und zur Schichtenlupe. Sie läuft in einem Übungsprojekt, dein eigenes Projekt bleibt unverändert. **Für mich erledigen** führt einen Schritt automatisch aus. Unter **Einstellungen** startest du sie erneut.

## Darstellung und klassisches Layout

Filius on iPad folgt der hellen oder dunklen Darstellung des iPads und den Textgrößen von Dynamic Type. Unter **Mehr › Hell oder dunkel** oder **Einstellungen › Darstellung** legst du die App fest auf Hell oder Dunkel. Das klassische Layout ist immer hell.

**Einstellungen › Darstellung › Klassisches Layout** holt die Oberfläche von Version 1.0 mit Menüleiste und Gerätepalette links zurück. Das hilft Klassen, deren Arbeitsblätter die alten Bildschirme zeigen. Projekte ändern sich dadurch nicht; du kannst jederzeit zurückwechseln.
