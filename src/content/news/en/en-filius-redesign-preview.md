---
locale: en
translationKey: filius-redesign-preview
slug: filius-redesign-preview
title: "A new face for Filius: why we are rethinking the interface"
summary: "Three design directions, one decision, and a few firm rules: an early look at the new interface of Filius on iPad and the reasons behind it. With a reader poll."
publishedAt: 2026-12-11
kind: preview
topics:
  - Design
  - Interface
  - Teaching
  - Preview
readingMinutes: 8
featured: true
poll: redesign-2026
---

“Works great, but it looks like something from the 2000s.” That was roughly the feedback we received this autumn. It was meant kindly, and it was right.

Filius on iPad started with a clear goal: whatever works in class with the Java version of Filius should work just as well on iPad. So for version 1.0 we deliberately kept much of what teachers already know: the toolbar with hammer, play and pencil, the photo-realistic device pictures, the bar along the bottom. Anyone who knows Filius feels at home straight away. That still matters.

But an iPad is not a school PC with a mouse. It is used with a finger, often standing at a desk, sometimes in portrait next to a worksheet. And learners unconsciously compare every app with the apps they use every day. An interface that feels foreign costs attention that should go to the network.

![Today’s Filius on iPad 1.0 in design mode with a small network of two notebooks, two switches, a router and a DNS server: a toolbar of icons at the top, photo-realistic devices on the left, an info bar at the bottom.](../../../assets/news/redesign/classic-design.webp)

_Today: Filius on iPad 1.0 in design mode._

## Three directions instead of one opinion

Before touching any code, we designed three deliberately different directions as mockups. All three show the same small school network with two subnets, a router, a web server and a DNS server, so they can be compared fairly.

### A · Glass

The first direction follows current iPadOS design closely. Tools float above the canvas as translucent glass bars, the device list is a sidebar, and settings open in an inspector on the right. The canvas itself stays calm: white device tiles, thin cables, nothing else.

![Mockup A: floating glass bars, the device list on the left, and on the right the inspector of a router with its interfaces.](../../../assets/news/redesign/direction-a-glass.webp)

_Mockup A · Glass._

### B · Classroom

The second direction comes from the classroom: graph paper in the background, boldly coloured devices like stickers, a dock along the bottom, and small tips right inside the form, for example that the gateway is the router’s address. It is the friendliest of the three and explains the most on its own.

![Mockup B: graph paper, coloured devices, a dock below; on the right a card with input fields and a yellow tip about the gateway.](../../../assets/news/redesign/direction-b-classroom.webp)

_Mockup B · Classroom._

### C · Layer lens

The third direction puts a teaching idea at the centre. A lens at the bottom switches between the layers L1 to L7: cables, MAC, IP, ports, applications. With the IP lens, subnets become coloured zones, and you can see at a glance that the router is the only device that sits in two networks.

![Mockup C: two coloured zones for network A and network B, devices with small layer badges, and the lens at the bottom from L1 Cables to L7 Apps.](../../../assets/news/redesign/direction-c-layer-lens.webp)

_Mockup C · Layer lens._

## What we chose

In the end we did not take any one direction as it was. We combined them: **A’s glass look as the foundation, and C’s layer lens as an optional teaching view.**

A won because it makes the app feel at home on iPad. Controls sit where people expect them from other apps, and the canvas belongs to the network. In class that matters more than any decoration.

C won because the lens shows something you could otherwise only explain. But it is not mandatory. By default it is off, and the interface looks like A. When you want to talk about subnets or ports, you switch on the matching layer.

![Chosen direction: glass bars as in A, plus C’s IP lens with two coloured network zones. The lens can be switched off at the bottom with “Off”.](../../../assets/news/redesign/chosen-design-ip-lens.webp)

_Mockup: glass look with the IP lens switched on._

B taught us a lot but did not become the foundation. The coloured devices are charming, but we need colour for something else: in the lens, colours stand for layers and networks. If a router is orange because it is a router and also orange because it works on layer 3, that confuses more than it helps. We are keeping the idea of small tips inside forms, though.

## Packets you can read

The second big change is in simulation mode. Instead of a long table, a timeline shows every packet as a coloured mark, coloured by layer. Tap a packet and it opens like a set of nested envelopes: the Ethernet frame, inside it the IP packet, inside that the TCP segment, inside that the HTTP request.

![Simulation mockup: the network at the top with a packet on its way; below it the coloured timeline and packet 14 as nested envelopes from Ethernet to HTTP.](../../../assets/news/redesign/chosen-simulate-timeline.webp)

_Mockup: timeline and packet as envelopes._

That is exactly the picture we draw on the board in class. Now it sits right next to the real traffic.

## A computer that feels like a computer

When you opened a computer in simulation mode, you used to see a window full of icons. In future you will see a familiar desktop with a menu bar, a dock and files. The terminal is a window like on any computer, and applications such as a web server or DNS server are installed from a “Software” app that works like an app store.

![Computer desktop mockup: a menu bar, a terminal running ipconfig and ping, files on the desktop, and a dock with labelled programs.](../../../assets/news/redesign/chosen-computer-desktop.webp)

_Mockup: the desktop of a simulated computer._

![Software app mockup: categories on the left, and on the right servers to install such as web server, DNS server, DHCP server and firewall.](../../../assets/news/redesign/chosen-software-app.webp)

_Mockup: installing programs from the Software app._

The idea: learners should not first have to learn how Filius works. They should be able to practise right away how a computer on a network works.

## Rules that apply to every screen

We settled a few decisions early, so they are not debated again on every screen:

- **Every icon has a label.** A touchscreen has no mouse hover, so there are no tooltips either. An icon without text is a puzzle.
- **The classic interface stays.** Under Settings > Appearance you can switch back to the version 1.0 interface at any time. Nobody has to change course mid-school-year just because there is an update.
- **Projects stay compatible.** The new interface changes how Filius looks, not what a project contains.
- **The lens is optional.** It is a tool for particular moments in a lesson, not a requirement.
- **Accessibility is part of it.** Contrast, VoiceOver, larger text and a compact layout for split screen are part of the work, not an afterthought.

## What comes next

The pictures above are mockups. The first building blocks already run in an internal test build, though: the new canvas with glass bars, labelled tools and colour-outlined devices, the inspector for device configuration, and the switch back to the classic view. Here is the same project as in the very first picture, just in the new interface:

![Real test build: the same network with two notebooks, two switches, a router and a DNS server, now with glass bars at the top and left and labelled tools.](../../../assets/news/redesign/testbuild-glass-design.webp)

_Internal test build: the new canvas._

![Real test build: on the right the inspector for Notebook 1.10 with IP address, subnet mask, gateway and DNS server.](../../../assets/news/redesign/testbuild-glass-inspector.webp)

_Internal test build: device configuration in the inspector._

The new interface will not ship with the first App Store version but with a later update. The lens, the timeline and the desktop will follow step by step. We will only name a date once we can keep it.

Until then, we would most like to hear what you think. Which direction would you have picked? The poll below is anonymous, and if you want to tell us more, write to us through the [contact form](/en/support/).
