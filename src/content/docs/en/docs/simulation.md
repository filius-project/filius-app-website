---
title: Simulation mode
description: Start the simulation, use virtual computers, and follow network traffic.
sidebar:
  order: 7
---

Simulate mode freezes the design and creates a virtual network from it. Go back to Design mode for changes to the topology; use Simulate for applications and diagnostics.

<img class="doc-screenshot doc-screenshot--portrait" src="/docs-assets/v2/en/data-exchange.jpg" alt="Simulate mode with a running network and the Data exchange panel open" loading="eager">

## Start and stop the simulation

1. Save the design.
2. Choose **Simulate** in the mode switcher at the top.
3. Resolve any configuration warnings.
4. Set a suitable **Speed**.
5. Go back to **Design** to stop.

While the simulation runs, the project chip in the top-left corner shows the simulation clock. **Pause** stops the clock without ending the simulation; **Reset** starts it again from the beginning. Stopping ends the simulation, so note your results before you change the experiment.

## Open a virtual computer

Tap a PC or notebook. Its computer view opens with a desktop, a menu bar, and a Dock. Open the **Software** app in the Dock to install or remove applications on this device. See [Simulated applications](../applications/) for the complete reference.

Switches, routers, and gateways show status, interfaces, forwarding, or NAT views instead.

## Generate the first traffic

Open the **Command line** on PC 1:

```text
ipconfig
ping 192.168.1.20
arp
```

- `ipconfig` confirms the local configuration.
- The first `ping` may use ARP to discover the target’s hardware address.
- ICMP then carries request and reply.
- `arp` shows the learned neighbour.

A second ping may need fewer preparatory packets because ARP state already exists.

## Observe applications

Use a fixed sequence for higher-level protocols:

1. Verify IP reachability with `ping`.
2. If using a name, verify DNS with `host` or `nslookup`.
3. Start the server service and note its port.
4. Configure the client destination, protocol, and port.
5. Run the experiment.
6. Compare application output with the Data exchange panel.

## Data exchange

Tap **Data exchange** in the top bar, or in the Dock of a computer, to see the packets of one device. Pick a packet on the timeline or in the list; it opens as nested envelopes, one per layer. **Show path** lights up the cables it used. The layer lens also works while the simulation runs.

Look for the last successful stage:

- **no ARP:** check local subnet, link, and interface,
- **ARP but no ICMP result:** check target, route, and firewall,
- **DNS query without a suitable answer:** check DNS server and record,
- **TCP setup without application response:** check the service, port, and server application,
- **SMTP, POP3, or HTTP error:** check application data and credentials.

## Simulate packet loss deliberately

Use **Drop packets** in the top bar to introduce a controlled global outage into a running experiment. Press and hold the button: while it remains pressed, every newly transmitted simulated network frame is dropped. Release it and new traffic flows normally again.

A repeatable experiment:

1. Start a continuous `ping` or repeated client requests.
2. Press and hold **Drop packets** for several seconds.
3. Observe timeouts and events marked as dropped.
4. Release the button and verify that new requests succeed again.

The button affects the entire simulated network, not only the selected device. It is intentionally momentary and is disabled when the simulation stops or restarts.

## Export packet capture as text

In the Data exchange panel, choose the device and select **Export**. Filius on iPad saves UTF-8 tab-separated text scoped to that device and, when selected, its interface.

The export has deterministic ordering and works with spreadsheets or custom analysis. Passwords, credentials, Remote Link codes, payloads, and message bodies are removed or marked. Capture retention is bounded so a long simulation cannot grow memory without limit. If older events have already been discarded, the export reports their count explicitly.

## Export a detailed report

Open **More › Export** and choose **Export detailed report**. The text report summarizes project metadata, links, devices and interfaces, applications, routes, DNS, DHCP, NAT and port forwarding, firewall, web and email configuration, Remote Links, packet loss, traffic statistics, and individual events.

Use the report for submissions, troubleshooting, or comparing two experiment states. Sensitive values and message content are redacted. It is a snapshot of the current project and retained runtime data; when packet retention has removed older events, the report also states how many were discarded.

## Diagnostic order

1. Cable and link state (**L1 Cables** lens)
2. IP address and subnet mask (**L3 IP** lens)
3. Default gateway and route table
4. DNS when hostnames are used
5. Firewall rules
6. Server process and destination port
7. Client configuration
8. Data exchange, `tcpdump`, and runtime logs

:::tip
Change only one variable per repetition. That makes the cause of a success or failure visible in the packet sequence.
:::
