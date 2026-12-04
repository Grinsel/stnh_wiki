# A strange discovery

- **Type:** Event
- **ID:** `STH_romulan_flavour.17`
- **Listed in:** [Events > STH_romulan_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.17](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.17)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_romulan_flavour` (faction: romulan, category: misc, 37 events)
- **Title:** A strange discovery (text key `STH_romulan_flavour.17.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_romulanTNGEra` ([image](https://www.stnewhorizons.org/pictures/romulanTNGEra.webp))
- **Source file:** `STH_romulan_flavour_events.txt`

## Description

The \[Root.GetName\] was conducting combat readiness drills when internal sensors detected an anomalous reading near the ship's computer core.

Investigating further an engineering team has located a device attached to the power grid in a maintenance access corridor that appear to be transmitting sensitive ship information.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country flag *"romulan_star_empire"* is set
- The leader exists
- **The leader:**
  - Has Total Skill: more than 3
  - **Not:** Leader flag *"talShiarInvestigated"* is set
- Is In Combat: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"officer"*
  - Set leader flag *"talShiarInvestigated"*

## Options (1)

1. This must be investigated.

## Option 1 of 1: This must be investigated.

Button text key: `STH_romulan_flavour.17.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_romulan_flavour.18](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.18.md) after 1 days
    - **50:**
      - Trigger event [STH_romulan_flavour.19](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.19.md) after 1 days

### Triggers events

- [Obsidian Lockbox](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.18.md) (`STH_romulan_flavour.18`)
- [Obsidian Lockbox](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.19.md) (`STH_romulan_flavour.19`)

## Triggered By (1)

Events that fire this event:

- [`STH_romulan_flavour.26`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.26.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Obsidian Lockbox](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.18.md) (`STH_romulan_flavour.18`) - from option 1
- [Obsidian Lockbox](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.19.md) (`STH_romulan_flavour.19`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_romulan_flavour.26`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.26.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_romulan_flavour.26`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.26.md)
- depth 1: [A strange discovery](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.17.md) (`STH_romulan_flavour.17`) <- **this event**
- depth 2: [Obsidian Lockbox](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.18.md) (`STH_romulan_flavour.18`)
- depth 2: [Obsidian Lockbox](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.19.md) (`STH_romulan_flavour.19`)

## Flags set by this event

`talShiarInvestigated`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
