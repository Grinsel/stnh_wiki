# Obsidian Order Trial

- **Type:** Event
- **ID:** `STH_cardassian_flavour.15`
- **Listed in:** [Events > STH_cardassian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-cardassian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_flavour&selectedEvent=STH_cardassian_flavour.15](https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_flavour&selectedEvent=STH_cardassian_flavour.15)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_cardassian_flavour` (faction: cardassian, category: misc, 22 events)
- **Title:** Obsidian Order Trial (text key `STH_cardassian_flavour.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_fiveLights` ([image](https://www.stnewhorizons.org/pictures/fiveLights.webp))
- **Source file:** `STH_cardassian_flavour_events.txt`

## Description

Gul \[Root.GetLeaderName\] is shackled and led swiftly into a small room before being thrown the floor near a dark clothed operative of the Obsidian Order.

'This won't be a... standard inquiry, Gul' the operative sneers, as she manhandles the Gul into the chair. A large thump to the back of the head knocks the Gul unconscious.

'Failure to follow directives, overzealousness in carrying orders out, delay in carrying out orders...' False statements wash over Gul \[Root.GetLeaderName\] as bright lights flash upon him and the beatings continue throughout the day.

Days later Gul \[Root.GetLeaderName\] wakes up to the sound of the Executive Officer arguing with the operative. Snarling, the operative walks over to Gul \[Root.GetLeaderName\] and begins to untie the restraints. Gul \[Root.GetLeaderName\] turns to the agent and barks out a laugh.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"officer"*

## Options (1)

1. There are four lights.

## Option 1 of 1: There are four lights.

Button text key: `STH_cardassian_flavour.15.a`

### Effects

- **The leader:**
  - Gain trait: **Resilient**
- **The owner:**
  - **The owner:**
    - Small Fixed Influence Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [Obsidian Order Investigation](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.14.md) (`STH_cardassian_flavour.14`) - via option 1 "This is preposterous!"

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Obsidian Order Investigation](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.11.md) (`STH_cardassian_flavour.11`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Obsidian Order Investigation](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.11.md) (`STH_cardassian_flavour.11`)
- depth 1: [Obsidian Order Trial](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.12.md) (`STH_cardassian_flavour.12`)
- depth 1: [Obsidian Order Trial](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.13.md) (`STH_cardassian_flavour.13`)
- depth 1: [`STH_cardassian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.10.md)
- depth 2: [Obsidian Order Investigation](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.14.md) (`STH_cardassian_flavour.14`)
- depth 3: [Obsidian Order Trial](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.15.md) (`STH_cardassian_flavour.15`) <- **this event**
- depth 3: [Obsidian Order Trial](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.16.md) (`STH_cardassian_flavour.16`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
