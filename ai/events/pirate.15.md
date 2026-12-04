# Pirate Haven Destroyed

- **Type:** Event
- **ID:** `pirate.15`
- **Listed in:** [Events > pirate](https://www.stnewhorizons.org/ai/events/groups/pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.15](https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.15)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `pirate` (faction: generic, category: misc, 27 events)
- **Title:** Pirate Haven Destroyed (text key `pirate.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `pirate_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The \[pirate_slayers.GetName\] reports that the timeworn pirate galleons have been destroyed. Save for any stragglers in nearby systems, galactic piracy is a thing of the past... For now.

**Condition** (this text is used if):

- **Not:** Event chain *"l_cluster_chain"* is active

## Description variant 2 of 2

The \[killer_fleet.GetName\] reports that the timeworn pirate galleons in the \[killer_fleet.solar_system.GetName\] system have been destroyed. Save for any stragglers in nearby systems, galactic piracy is a thing of the past... For now.

We were able to recover a considerable hoard of ill-gained loot from their strong room, including an ancient datapad which, startlingly, seems to offer fresh insights into how the mysterious L-Gates function.

**Condition** (this text is used if):

- Event chain *"l_cluster_chain"* is active

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"privateers_destroyed"*

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- Gain Minerals +2500, Energy Credits +1500, Alloys +750
- Generate Lcluster Clue: **yes**

## Triggered By (1)

Events that fire this event:

- [`pirate.13`](https://www.stnewhorizons.org/ai/events/pirate.13.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`pirate.13`](https://www.stnewhorizons.org/ai/events/pirate.13.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`pirate.13`](https://www.stnewhorizons.org/ai/events/pirate.13.md)
- depth 1: [Pirate Haven Destroyed](https://www.stnewhorizons.org/ai/events/pirate.15.md) (`pirate.15`) <- **this event**

## Flags set by this event

`privateers_destroyed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
