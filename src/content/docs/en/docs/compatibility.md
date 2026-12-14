---
title: FILIUS compatibility
description: What .fls content is editable, preserved, or unavailable on iPad.
sidebar:
  order: 7
---

Filius on iPad treats the FILIUS project format as a compatibility contract.

## Supported workflows

- import `.fls` files
- edit known devices, links, and configuration
- save and reopen projects
- use supported simulated applications
- preserve unknown content within explicit safety bounds

## Preserved does not mean executable

Unknown JavaBean/XML content may remain in a project even when Filius on iPad cannot execute it.

## Remote Link in version 2.0

You can place Remote links and pair two of them **inside one project** (**This project**). This joins two separately drawn parts of a diagram.

The **Another iPad** connection, which joins the simulations of two iPads over the local network, is not active in version 2.0. A project that already contains such a configuration keeps it, but the link stays inactive and the inspector offers to switch it to **This project**.

The LAN implementation exists and has automated coverage. Its final acceptance still requires two physical iPads on the same local network, including the iPadOS Local Network permission, automatic discovery, manual address fallback, reconnection, and a realistic classroom workflow.

:::caution[Do not plan a lesson around it yet]
Use **This project** for a Remote Link experiment that must run reliably today. Plan **Another iPad** only after two-iPad acceptance has been recorded for the specific release.
:::

## Desktop boundary

Arbitrary applications from the desktop software wizard require a compiler, JVM, and desktop APIs that are unavailable on iPad.

:::danger[Check before class]
Open existing course projects in Filius on iPad and test every required application. Loading a file successfully does not prove that all desktop-specific content can run on iPad.
:::
