---
title: Interface and controls
description: The 2.1 interface explained, with its toolbars, modes, canvas, layer lens, inspector, and computer view.
sidebar:
  order: 3
---

This page explains the visible elements of **Filius on iPad 2.1**. Names refer to a full-screen iPad window. In Split View or a narrow window, the bars stack and some commands move into menus.

<img class="doc-screenshot doc-screenshot--portrait" src="/docs-assets/v2/en/ip-lens.jpg" alt="Filius on iPad 2.1 with the mode switcher at the top, the device sidebar on the left, and the IP lens shading each network in its own colour" loading="eager">

Every button has a text label under its icon, because an iPad has no hover tooltips.

## Top bar

The top bar floats above the canvas. It has three parts.

**Project (left).** **Devices** shows or hides the device sidebar. Next to it are the project name and the device count. While a simulation runs, it shows the simulation clock instead.

**Mode switcher (centre).** It switches between the three modes:

| Mode         | What it is for                                                                    |
| ------------ | --------------------------------------------------------------------------------- |
| **Design**   | Place devices, draw cables, and edit network settings.                            |
| **Simulate** | Starts the simulation. Virtual computers and their applications become available. |
| **Document** | Adds text and rectangles to the diagram and exports it as an image or PDF.        |

**Tools (right).** The buttons change with the mode:

- In **Design**: **Delete**, **Undo**, **Redo**, and **Zoom**. Zoom shows the current scale; tap it to return to 100 %.
- In **Simulate**: **Pause**, **Speed**, **Reset**, **Data exchange**, and **Drop packets**.
- Always: **Share** and **More**.

### The More menu

**More** (`•••`) contains:

- **New**, **Open**, and **Save**,
- **Export**: the Filius project (`.fls`), an image (PNG), a PDF document, or the detailed report,
- the experimental protocol application builder, if it is enabled in Settings,
- **Light or dark**: Automatic, Light, or Dark,
- the **Handbook**, which works without internet,
- **Settings**, **Help**, and **Information**.

### Simulation speed

**Speed** sets the virtual time and the delay per connection as a percentage. A low value makes packet sequences easier to follow; a high value finishes longer experiments sooner. It does **not** change the speed of the iPad’s real Wi-Fi or Internet connection.

:::tip
Use a slow setting while discussing packets in class. Increase it after the configuration has been verified.
:::

## Device sidebar and tool pill

The sidebar on the left holds PC, Notebook, Switch, Router, Gateway, and Remote link. Drag an item onto the canvas, or tap it and then tap the canvas.

The tool pill in the bottom-left corner switches between **Select** and **Cable**. Every device is described on [Devices and connections](../devices/).

## Canvas

The large central area is the network diagram.

- Drag devices to rearrange them. Cables stay attached.
- Pinch to zoom. Drag on empty space to move the view.
- Lines represent cables between ports.
- A selected device gets a coloured outline.
- Tap empty space to clear the selection.
- In Document mode, text and rectangles appear above the network.

A clear layout, with end devices outside, switches near the centre, and routers between subnets, makes the network easier to explain and troubleshoot.

## Layer lens

The lens bar at the bottom of the canvas shows one network layer at a time on top of the diagram:

| Lens          | What you see                                                                     |
| ------------- | -------------------------------------------------------------------------------- |
| **Off**       | The plain diagram.                                                               |
| **L1 Cables** | How many ports of each device are plugged in.                                    |
| **L2 MAC**    | MAC addresses. Switches work on this layer.                                      |
| **L3 IP**     | IP addresses. Each network is shaded in its own colour; the router sits between. |
| **L4 Ports**  | Ports used by services.                                                          |
| **L7 Apps**   | Installed applications.                                                          |

A short explanation of the chosen layer appears in the top-right corner. A small badge on each device shows the highest layer it works on, and devices that don’t reach the chosen layer turn grey. The lens is off in new projects and works in Design and Simulate mode.

## Inspector

Select a device in Design mode to open the inspector on the right. Depending on the device, it shows:

- name and device label,
- ports and which ones are in use,
- IPv4 address and subnet mask per interface,
- default gateway and DHCP,
- additional router interfaces, routes, and forwarding,
- WAN and LAN sides of a gateway,
- pairing settings of a Remote link.

Changes apply at once. There are no Save or Cancel buttons; use **Undo** to take a change back.

## Computer view

In Simulate mode, tap a PC or notebook to open its computer view. It looks like a Mac desktop:

<img class="doc-screenshot doc-screenshot--portrait" src="/docs-assets/v2/en/desktop.jpg" alt="Computer view of a notebook with a menu bar, a network widget, desktop files, and a Dock with labelled apps" loading="lazy">

- The bar at the top shows the device and its IP address, and switches between **Desktop**, **Data exchange**, and **Network**. **Done** closes the view.
- A menu bar shows the active application.
- A network widget on the desktop shows IP address, subnet mask, gateway, and DNS server.
- The **Dock** at the bottom holds the installed applications, the **Software** app, and **Data exchange**.

Switches, routers, and gateways show status, interfaces, forwarding, or NAT views instead.

## Data exchange panel

During a simulation, **Data exchange** opens a panel with the packets of one device:

<img class="doc-screenshot doc-screenshot--portrait" src="/docs-assets/v2/en/data-exchange.jpg" alt="Data exchange panel with a timeline of packets and an ARP packet shown as nested envelopes" loading="lazy">

- Choose the device at the top left, and **Timeline** or **List** at the top right.
- Filter by layer (**Ethernet**, **IP**, **TCP · UDP**, **Apps**) or type a filter such as `tcp 192.168.0.2:49152 <-> 192.168.0.3:80`.
- Tap or drag along the timeline to pick a packet. It opens as nested envelopes: Ethernet frame, IP packet, TCP segment or UDP datagram, and application data.
- **Show path** lights up the cables the packet used.
- **Export** saves the capture as text. **Clear tables** empties it.

Open the panel after `ping`, DNS, HTTP, email, or client/server experiments to explain not just the result but also the route through the network.

## Help inside the app

- **What is this?** Touch and hold a device in the sidebar, a tool, or the layer lens and choose **What is this?**. You get a short explanation with a link to the right part of the handbook.
- **Handbook:** this documentation ships inside the app and needs no internet. Open it from **More › Handbook**.
- **Tour:** the introduction uses the real interface and leads from the first computer to a ping, the Data exchange panel, and the layer lens. It runs in a practice project, so your own project stays as it is. **Do it for me** performs a step for you. Start it again from **Settings**.

## Appearance and Classic layout

Filius on iPad follows the iPad’s light or dark appearance and Dynamic Type text sizes. To keep the app light or dark, use **More › Light or dark** or **Settings › Appearance**. The classic layout is always light.

**Settings › Appearance › Classic layout** brings back the interface of version 1.0, with the menu bar and the device palette on the left. This helps classes whose worksheets show the old screens. Projects are not affected; you can switch back at any time.
