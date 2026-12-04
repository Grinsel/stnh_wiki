# An odd Report

- **Type:** Event
- **ID:** `STH_cardassian_flavour.20`
- **Listed in:** [Events > STH_cardassian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-cardassian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_flavour&selectedEvent=STH_cardassian_flavour.20](https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_flavour&selectedEvent=STH_cardassian_flavour.20)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_cardassian_flavour` (faction: cardassian, category: misc, 22 events)
- **Title:** An odd Report (text key `STH_cardassian_flavour.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_galorCruiser` ([image](https://www.stnewhorizons.org/pictures/galorCruiser.webp))
- **Source file:** `STH_cardassian_flavour_events.txt`

## Description

The \[Root.GetFleetName\] was conducting combat readiness drills when external sensors detected an anomalous reading several million kilometres starboard.

'Gul, the reading appears to be a container of domestic design. It is shielded from scans but it does appear to be safe,' the Science Officer reports. Gul \[Root.GetLeaderName\] orders it transported aboard into the cargo hold.

Upon closer inspection it appears to be an standard type six storage container with a blinking display asking for a command code. After entering \[officer.GetHerHis\] command code Gul \[Root.GetLeaderName\] is presented with another panel with what appears to be a retinal scanner port.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country type is **Fail text**
  - Country flag *"cardassian_union"* is set
- The leader exists
- **The leader:**
  - Has Total Skill: fewer than 3
  - Is Stnh Commander: **yes**
  - **Not:** Leader flag *"obsidianOrderInvestigated"* is set
- Is In Combat: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"officer"*
  - Set leader flag *"obsidianOrderInvestigated"*

## Options (1)

1. Time to see what's inside.

## Option 1 of 1: Time to see what's inside.

Button text key: `STH_cardassian_flavour.20.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - Trigger event [STH_cardassian_flavour.21](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.21.md) after 1 days
    - **40:**
      - Trigger event [STH_cardassian_flavour.22](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.22.md) after 1 days
    - **40:**
      - Trigger event [STH_cardassian_flavour.23](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.23.md) after 1 days
    - **10:**
      - Trigger event [STH_cardassian_flavour.24](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.24.md) after 1 days

### Triggers events

- [Authorisation Accepted](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.21.md) (`STH_cardassian_flavour.21`)
- [Authorisation Accepted](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.22.md) (`STH_cardassian_flavour.22`)
- [Authorisation Denied](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.23.md) (`STH_cardassian_flavour.23`)
- [Authorisation Denied](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.24.md) (`STH_cardassian_flavour.24`)

## Triggered By (1)

Events that fire this event:

- [`STH_cardassian_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.25.md) - via its own effects (not a specific option)

## Triggers (4)

Events this event fires:

- [Authorisation Accepted](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.21.md) (`STH_cardassian_flavour.21`) - from option 1
- [Authorisation Accepted](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.22.md) (`STH_cardassian_flavour.22`) - from option 1
- [Authorisation Denied](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.23.md) (`STH_cardassian_flavour.23`) - from option 1
- [Authorisation Denied](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.24.md) (`STH_cardassian_flavour.24`) - from option 1

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [`STH_cardassian_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.25.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_cardassian_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.25.md)
- depth 1: [A Strange Discovery](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.17.md) (`STH_cardassian_flavour.17`)
- depth 1: [An odd Report](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.20.md) (`STH_cardassian_flavour.20`) <- **this event**
- depth 2: [Obsidian Lockbox](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.18.md) (`STH_cardassian_flavour.18`)
- depth 2: [Obsidian Lockbox](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.19.md) (`STH_cardassian_flavour.19`)
- depth 2: [Authorisation Accepted](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.21.md) (`STH_cardassian_flavour.21`)
- depth 2: [Authorisation Accepted](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.22.md) (`STH_cardassian_flavour.22`)
- depth 2: [Authorisation Denied](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.23.md) (`STH_cardassian_flavour.23`)
- depth 2: [Authorisation Denied](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.24.md) (`STH_cardassian_flavour.24`)

## Flags set by this event

`obsidianOrderInvestigated`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
