---
title: Simulieren
description: Simulation starten, virtuelle Rechner bedienen und Netzwerkverkehr verfolgen.
sidebar:
  order: 7
---

Der Modus **Simulieren** friert den Entwurf ein und erzeugt daraus ein virtuelles Netzwerk. Änderungen an der Topologie erfolgen wieder im **Entwurf**; Anwendungen und Diagnose gehören zum Simulieren.

<img class="doc-screenshot doc-screenshot--portrait" src="/docs-assets/v2/de/data-exchange.jpg" alt="Modus Simulieren mit laufendem Netzwerk und geöffnetem Datenaustausch" loading="eager">

## Simulation starten und stoppen

1. Entwurf speichern.
2. Oben im Modusumschalter **Simulieren** wählen.
3. Eventuelle Konfigurationshinweise beheben.
4. Mit **Tempo** eine passende Geschwindigkeit einstellen.
5. Zum Beenden wieder zu **Entwurf** wechseln.

Während die Simulation läuft, zeigt das Projektfeld oben links die Simulationsuhr. **Pause** hält die Uhr an, ohne die Simulation zu beenden; **Zurücksetzen** startet sie von vorn. Beim Stoppen endet die Simulation. Speichere relevante Projektänderungen und dokumentiere Ergebnisse, bevor du einen Versuch grundlegend umbaust.

## Virtuellen Rechner öffnen

Tippe auf einen Rechner oder ein Notebook. Die Rechneransicht öffnet sich mit Schreibtisch, Menüleiste und Dock. Über die App **Software** im Dock lassen sich Anwendungen pro Gerät installieren oder entfernen. Die vollständige Referenz steht unter [Simulierte Anwendungen](../applications/).

Netzwerkgeräte wie Switch, Router oder Gateway öffnen stattdessen Status-, Schnittstellen-, Weiterleitungs- oder NAT-Ansichten.

## Ersten Verkehr erzeugen

Die **Befehlszeile** auf PC 1 öffnen:

```text
ipconfig
ping 192.168.1.20
arp
```

- `ipconfig` bestätigt die lokale Konfiguration.
- Beim ersten `ping` kann zunächst ARP die Hardwareadresse des Ziels ermitteln.
- Danach transportiert ICMP Anfrage und Antwort.
- `arp` zeigt den erlernten Nachbarn.

Wenn der zweite Ping weniger vorbereitende Pakete erzeugt, kann das am bereits gefüllten ARP-Zustand liegen.

## Anwendungen beobachten

Für höhere Protokolle eine klare Reihenfolge verwenden:

1. IP-Erreichbarkeit mit `ping` prüfen.
2. Falls ein Name verwendet wird, DNS mit `host` oder `nslookup` prüfen.
3. Serverdienst starten und Port notieren.
4. Client mit Ziel, Protokoll und Port konfigurieren.
5. Versuch ausführen.
6. Anwendungsausgabe und Datenaustausch vergleichen.

## Datenaustausch

Tippe oben in der Leiste oder im Dock eines Rechners auf **Datenaustausch**, um die Pakete eines Geräts zu sehen. Wähle ein Paket auf der Zeitleiste oder in der Liste; es öffnet sich als verschachtelte Umschläge, einer pro Schicht. **Weg zeigen** hebt die benutzten Kabel hervor. Auch die Schichtenlupe funktioniert, während die Simulation läuft.

Suche beim Fehler nach dem letzten erfolgreichen Schritt:

- **kein ARP:** falsches lokales Netz, Link oder Schnittstelle,
- **ARP, aber kein ICMP-Ergebnis:** Ziel, Route oder Firewall prüfen,
- **DNS-Anfrage ohne passende Antwort:** DNS-Server und Eintrag prüfen,
- **TCP-Aufbau ohne Anwendungsantwort:** Dienst, Port und Serveranwendung prüfen,
- **SMTP/POP3/HTTP-Fehler:** Anwendungsdaten und Zugangskonfiguration prüfen.

## Gezielten Paketverlust simulieren

Mit **Pakete verwerfen** in der oberen Leiste lässt sich ein globaler Ausfall gezielt in einen laufenden Versuch einbauen. Halte die Schaltfläche gedrückt: Solange der Druck aktiv ist, werden alle neu übertragenen simulierten Netzwerk-Frames verworfen. Nach dem Loslassen fließt neuer Verkehr wieder normal.

Ein reproduzierbarer Versuch:

1. Einen fortlaufenden `ping` oder wiederholte Clientanfragen starten.
2. **Pakete verwerfen** einige Sekunden gedrückt halten.
3. Währenddessen Timeouts und als verworfen markierte Ereignisse beobachten.
4. Loslassen und prüfen, ob neue Anfragen wieder erfolgreich sind.

Die Funktion wirkt auf die gesamte simulierte Topologie, nicht nur auf das ausgewählte Gerät. Sie ist absichtlich momentbezogen und wird beim Beenden oder Neustarten der Simulation deaktiviert.

## Paketmitschnitt als Text exportieren

Wähle im Datenaustausch das Gerät und tippe **Exportieren**. Filius on iPad speichert einen UTF-8-Text im TSV-Format, der dem aktuell gewählten Gerät und – falls ausgewählt – der Schnittstelle entspricht.

Der Export ist deterministisch sortiert und für Tabellenprogramme sowie eigene Auswertungen geeignet. Passwörter, Zugangsdaten, Remote-Link-Codes, Nutzdaten und Nachrichtentexte werden entfernt oder markiert. Die Paketaufzeichnung ist begrenzt, damit lange Simulationen den Speicher nicht unbegrenzt vergrößern. Wenn ältere Ereignisse bereits verworfen wurden, weist der Export ihre Anzahl ausdrücklich aus.

## Detailbericht exportieren

Öffne **Mehr › Exportieren** und wähle **Detailbericht exportieren**. Der Textbericht fasst Projektmetadaten, Verbindungen, Geräte und Schnittstellen, Anwendungen, Routen, DNS, DHCP, NAT und Portweiterleitungen, Firewall, Web- und E-Mail-Konfiguration, Remote Links, Paketverlust sowie Verkehrsstatistik und einzelne Ereignisse zusammen.

Der Bericht ist für Abgabe, Fehlersuche und Vergleich zweier Versuchsstände gedacht. Sensible Werte und Nachrichteninhalte werden redigiert. Er ist eine Momentaufnahme des aktuellen Projekts und der noch gespeicherten Laufzeitdaten; bei begrenzter Paketaufzeichnung nennt er auch die Zahl älterer, bereits entfernter Ereignisse.

## Diagnose-Reihenfolge

1. Kabel und Linkstatus (Lupe **L1 Kabel**)
2. IP-Adresse und Netzmaske (Lupe **L3 IP**)
3. Standardgateway und Routingtabelle
4. DNS, falls Hostnamen verwendet werden
5. Firewallregeln
6. Serverprozess und Zielport
7. Clientkonfiguration
8. Datenaustausch, `tcpdump` und Laufzeitprotokoll

:::tip
Ändere pro Wiederholung nur eine Variable. So lässt sich die Ursache eines Erfolgs oder Fehlers aus der Paketfolge ableiten.
:::
