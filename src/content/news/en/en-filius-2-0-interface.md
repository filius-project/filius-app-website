---
locale: en
translationKey: filius-2-0-interface
slug: filius-2-0-interface
title: "Filius on iPad 2.0: the new interface is built"
summary: "Floating toolbars with labels, a layer lens for teaching, packets as envelopes, a Mac-style computer and a Software app. Version 2.0 is finished in development, and the classic look stays available."
publishedAt: 2026-12-12
kind: preview
topics:
  - Design
  - Interface
  - Teaching
  - Preview
readingMinutes: 5
featured: true
---

The new interface for Filius on iPad is built. In the [design preview](/en/news/filius-redesign-preview/) we showed three directions and the one we chose. It is version 2.0, and it is the version Filius on iPad will launch with on the App Store. Everything below comes from the real app, with real projects and real simulated packets, not from mockups.

## Labels on every button

Tools now float above the network as glass bars: Design, Simulate and Document at the top, devices in a narrow sidebar, and Select and Cable in a small pill. Every icon has a word under it. An iPad has no mouse pointer and no tooltips, so a symbol alone is a guess, and guessing costs class time.

Device settings open in an inspector beside the network. Changes apply straight away, and anything can be undone, so there is no Save or Cancel to forget.

## A lens for each layer

![The network “zwei Rechnernetze” with the IP lens on: each subnet is a shaded area, the router sits between them with one address in each.](../../../assets/news/filius-2-0/en-ip-lens.jpg)

_The IP lens on a network with two subnets._

The new layer lens at the bottom of the screen switches between L1 Cables, L2 MAC, L3 IP, L4 Ports and L7 Apps. Each device then shows only what matters on that layer. With the IP lens, every subnet becomes a shaded area, and it is easy to see that the router is the one device with an address in both networks. The lens starts switched off, so a new project looks calm.

## Packets you can open

![The data exchange panel: a colour timeline of packets, and an ARP packet shown as an Ethernet frame with the ARP packet inside it.](../../../assets/news/filius-2-0/en-data-exchange.jpg)

_Data exchange with a timeline and nested envelopes._

In Simulate mode the app turns green. Data exchange opens as a panel along the bottom, with a colour timeline and a list. Tap a packet and it opens like a set of envelopes: the Ethernet frame on the outside, then IP, then TCP or UDP, then the application data. The cables the packet travelled light up on the network. MAC addresses are shown in full, even on an 11-inch iPad.

## A computer that looks like a computer

![The command line on a notebook with a successful ping to the DNS server, the Dock with Command line, Web browser and Software below it.](../../../assets/news/filius-2-0/en-terminal.jpg)

_A ping from the command line._

Tapping a computer during the simulation now opens a desktop with a menu bar, a Dock with labels, a network widget with the IP address, subnet mask, gateway and DNS server, and files on the desktop. The terminal keeps its FILIUS name, Command line, so worksheets and the Java version still match.

![The Software app with a featured web server, sections for servers, clients and tools, and GET or OPEN buttons.](../../../assets/news/filius-2-0/en-software.jpg)

_The Software app._

Programs are installed from a Software app that works like an app store on a real tablet. Each program has a short description in plain language, such as “Serve web pages over HTTP” for the web server.

## Ready for the classroom

- **Dark mode**, for the new interface and the computer view.
- **Split View**: the app keeps working in a narrow window next to a worksheet or a PDF.
- **Larger touch targets and Dynamic Type**, checked with an automated accessibility audit.
- **German, English and French** throughout.

## The classic look stays

Many worksheets show the 1.0 interface. So the classic layout stays: turn it on in **Settings › Appearance › Classic layout**. Projects are not affected by the switch. The `.fls` format is unchanged, and files still open in desktop FILIUS.

## What happens next

Version 2.0 will be the first App Store release. Before then it needs a test on older school iPads. Details may still change until then.
