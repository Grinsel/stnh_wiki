# A Strange Discovery

- **Type:** Event
- **ID:** `STH_cardassian_flavour.17`
- **Listed in:** [Events > STH_cardassian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-cardassian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_flavour&selectedEvent=STH_cardassian_flavour.17](https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_flavour&selectedEvent=STH_cardassian_flavour.17)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_cardassian_flavour` (faction: cardassian, category: misc, 22 events)
- **Title:** A Strange Discovery (text key `STH_cardassian_flavour.17.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_galorCruiser` ([image](https://www.stnewhorizons.org/pictures/galorCruiser.webp))
- **Source file:** `STH_cardassian_flavour_events.txt`

## Description

The \[Root.GetName\] was conducting combat readiness drills when internal sensors detected an anomalous reading near the ship's computer core.

Investigating further an engineering team has located a device attached to the power grid in a maintenance access corridor that appear to be transmitting sensitive ship information.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country flag *"cardassian_union"* is set
- The leader exists
- **The leader:**
  - Has Total Skill: more than 3
  - **Not:** Leader flag *"obsidianOrderInvestigated"* is set
- Is In Combat: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"officer"*
  - Set leader flag *"obsidianOrderInvestigated"*

## Options (1)

1. This must be investigated.

## Option 1 of 1: This must be investigated.

Button text key: `STH_cardassian_flavour.17.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_cardassian_flavour.18](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.18.md) after 1 days
    - **50:**
      - Trigger event [STH_cardassian_flavour.19](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.19.md) after 1 days

### Triggers events

- [Obsidian Lockbox](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.18.md) (`STH_cardassian_flavour.18`)
- [Obsidian Lockbox](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.19.md) (`STH_cardassian_flavour.19`)

## Triggered By (1)

Events that fire this event:

- [`STH_cardassian_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.25.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Obsidian Lockbox](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.18.md) (`STH_cardassian_flavour.18`) - from option 1
- [Obsidian Lockbox](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.19.md) (`STH_cardassian_flavour.19`) - from option 1

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [`STH_cardassian_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.25.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_cardassian_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.25.md)
- depth 1: [A Strange Discovery](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.17.md) (`STH_cardassian_flavour.17`) <- **this event**
- depth 1: [An odd Report](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.20.md) (`STH_cardassian_flavour.20`)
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
