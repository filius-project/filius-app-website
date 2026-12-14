---
title: Entwurfsmodus
description: Geräte platzieren, verbinden, auswählen und vollständig konfigurieren.
sidebar:
  order: 5
---

Im Modus **Entwurf** entsteht die physische und logische Grundstruktur des Netzwerks. Wähle ihn oben im Modusumschalter. Alle Geräte der Geräteleiste sind unter [Geräte und Verbindungen](../devices/) erklärt.

<img class="doc-screenshot doc-screenshot--portrait" src="/docs-assets/v2/de/ip-lens.jpg" alt="Modus Entwurf mit Geräteleiste, einem Netz aus Notebooks, Switches und Vermittlungsrechner sowie eingeschalteter IP-Lupe" loading="eager">

## 1. Topologie planen

Definiere vor dem Platzieren die Rollen: Welche Geräte sind Clients, welche bieten Dienste an, und welche Netze sollen durch Router oder Gateway getrennt werden? Benenne Geräte frühzeitig nach ihrer Rolle.

Für ein erstes LAN genügen zwei Endgeräte. Für drei oder mehr Teilnehmer ist eine Stern-Topologie mit Switch übersichtlicher.

## 2. Geräte platzieren

Ziehe Rechner, Notebook, Switch, Vermittlungsrechner, Gateway oder Remote Link aus der Geräteleiste links auf die Arbeitsfläche. Ist sie ausgeblendet, tippe oben links auf **Geräte**. Halte zwischen Geräten genug Platz für Kabel, Adressangaben und Dokumentation.

Nach dem Auswählen eines Geräts können – abhängig vom Typ – Name, Schnittstellen, Position und Netzwerkkonfiguration bearbeitet werden.

## 3. Beschriftung aus IP- und MAC-Adresse ableiten

Für Rechner und Notebooks kann die Beschriftung auf der Arbeitsfläche automatisch aus der Netzwerkkonfiguration entstehen. Wähle das Gerät aus und wähle im Inspektor unter **Gerätebeschriftung** eine Quelle:

- **Manueller Name:** zeigt den eingegebenen Gerätenamen,
- **IP-Adresse:** zeigt die Adresse der primären Schnittstelle,
- **MAC-Adresse:** zeigt deren Hardwareadresse,
- **IP- und MAC-Adresse:** zeigt beide Werte gemeinsam.

Der manuelle Name bleibt als Ersatz erhalten, falls für die gewählte Quelle noch kein Wert verfügbar ist. Für Arbeitsblätter ist die IP-Beschriftung hilfreich; bei ARP- und Switch-Versuchen macht die MAC-Beschriftung die Zuordnung auf der Arbeitsfläche sichtbar.

## 4. Kabel erstellen

1. Unten links in der Werkzeugleiste **Kabel** wählen.
2. Erstes Gerät bzw. einen freien Anschluss antippen.
3. Zielgerät bzw. Zielanschluss antippen.
4. Prüfen, ob die Verbindung sichtbar und der Port belegt ist.
5. Mit **Auswählen** wieder Geräte verschieben und auswählen.

Direkte Endgerät-zu-Endgerät-Verbindungen sind möglich. Ein Switch wird benötigt, wenn mehrere Geräte gemeinsam in einem LAN arbeiten sollen.

## 5. IPv4-Adressen vergeben

Für einen direkten Test müssen beide Geräte im selben Netz liegen:

| Gerät |        Adresse |           Maske | Standardgateway |
| ----- | -------------: | --------------: | --------------: |
| PC 1  | `192.168.1.10` | `255.255.255.0` |            leer |
| PC 2  | `192.168.1.20` | `255.255.255.0` |            leer |

Bei `/24` müssen die ersten drei Zahlenblöcke übereinstimmen; die letzte Zahl muss pro Gerät eindeutig sein.

## 6. Zwei Subnetze verbinden

Beispiel:

| Bereich                 | Router-Adresse | Endgerät        | Gateway des Endgeräts |
| ----------------------- | -------------- | --------------- | --------------------- |
| LAN A `192.168.10.0/24` | `192.168.10.1` | `192.168.10.10` | `192.168.10.1`        |
| LAN B `192.168.20.0/24` | `192.168.20.1` | `192.168.20.10` | `192.168.20.1`        |

Der Vermittlungsrechner benötigt eine Schnittstelle in jedem Netz. Zur Kontrolle die Lupe **L3 IP** einschalten: Jedes Netz bekommt eine eigene farbige Fläche, und der Vermittlungsrechner sollte alle berühren. Ohne passendes Standardgateway senden Endgeräte Pakete für das andere Netz nicht zum Router.

## 7. Entwurf prüfen

Vor dem Wechsel zu „Simulieren“:

- kein notwendiger Anschluss frei oder versehentlich doppelt belegt,
- jede IPv4-Adresse im jeweiligen Netz eindeutig,
- Maske passend zum geplanten Subnetz,
- Standardgateway im lokalen Netz des Endgeräts,
- Router auf beiden Seiten adressiert,
- Remote Links eindeutig gepaart,
- Servergeräte sinnvoll benannt.

:::caution
Doppelte IP-Adressen, unterschiedliche Netze ohne Router, eine falsche Maske, ein Gateway außerhalb des lokalen Netzes oder fehlende Kabel führen zu schwer unterscheidbaren Fehlerbildern. Prüfe deshalb von der physischen Verbindung zur Anwendung – nicht umgekehrt.
:::
