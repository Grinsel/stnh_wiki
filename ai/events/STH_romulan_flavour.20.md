# An odd report

- **Type:** Event
- **ID:** `STH_romulan_flavour.20`
- **Listed in:** [Events > STH_romulan_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.20](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.20)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_romulan_flavour` (faction: romulan, category: misc, 37 events)
- **Title:** An odd report (text key `STH_romulan_flavour.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_romulanTNGEra` ([image](https://www.stnewhorizons.org/pictures/romulanTNGEra.webp))
- **Source file:** `STH_romulan_flavour_events.txt`

## Description

The \[Root.GetFleetName\] was conducting combat readiness drills when external sensors detected an anomalous reading several million kilometres starboard.

'Captain, the reading appears to be a container of domestic design. It is shielded from scans but it does appear to be safe,' the Science Officer reports. Captain \[Root.GetLeaderName\] orders it transported aboard into the cargo hold.

Upon closer inspection it appears to be an standard type six storage container with a blinking display asking for a command code. After entering \[officer.GetHerHis\] command code Captain \[Root.GetLeaderName\] is presented with another panel with what appears to be a retinal scanner port.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country type is **Fail text**
  - Country flag *"romulan_star_empire"* is set
- The leader exists
- **The leader:**
  - Has Total Skill: fewer than 3
  - Is Stnh Commander: **yes**
  - **Not:** Leader flag *"talShiarInvestigated"* is set
- Is In Combat: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"officer"*
  - Set leader flag *"talShiarInvestigated"*

## Options (1)

1. Time to see what's inside.

## Option 1 of 1: Time to see what's inside.

Button text key: `STH_romulan_flavour.20.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - Trigger event [STH_romulan_flavour.21](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.21.md) after 1 days
    - **40:**
      - Trigger event [STH_romulan_flavour.22](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.22.md) after 1 days
    - **40:**
      - Trigger event [STH_romulan_flavour.23](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.23.md) after 1 days
    - **10:**
      - Trigger event [STH_romulan_flavour.24](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.24.md) after 1 days

### Triggers events

- [Authorisation accepted](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.21.md) (`STH_romulan_flavour.21`)
- [Authorisation Accepted](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.22.md) (`STH_romulan_flavour.22`)
- [Authorisation Denied](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.23.md) (`STH_romulan_flavour.23`)
- [Authorisation Denied](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.24.md) (`STH_romulan_flavour.24`)

## Triggered By (1)

Events that fire this event:

- [`STH_romulan_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.25.md) - via its own effects (not a specific option)

## Triggers (4)

Events this event fires:

- [Authorisation accepted](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.21.md) (`STH_romulan_flavour.21`) - from option 1
- [Authorisation Accepted](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.22.md) (`STH_romulan_flavour.22`) - from option 1
- [Authorisation Denied](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.23.md) (`STH_romulan_flavour.23`) - from option 1
- [Authorisation Denied](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.24.md) (`STH_romulan_flavour.24`) - from option 1

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`STH_romulan_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.25.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_romulan_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.25.md)
- depth 1: [An odd report](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.20.md) (`STH_romulan_flavour.20`) <- **this event**
- depth 2: [Authorisation accepted](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.21.md) (`STH_romulan_flavour.21`)
- depth 2: [Authorisation Accepted](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.22.md) (`STH_romulan_flavour.22`)
- depth 2: [Authorisation Denied](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.23.md) (`STH_romulan_flavour.23`)
- depth 2: [Authorisation Denied](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.24.md) (`STH_romulan_flavour.24`)

## Flags set by this event

`talShiarInvestigated`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
