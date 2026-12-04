# Tal Shiar Trial

- **Type:** Event
- **ID:** `STH_romulan_flavour.16`
- **Listed in:** [Events > STH_romulan_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.16](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.16)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_romulan_flavour` (faction: romulan, category: misc, 37 events)
- **Title:** Tal Shiar Trial (text key `STH_romulan_flavour.16.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_romulanInterrogation` ([image](https://www.stnewhorizons.org/pictures/romulan_interrogation.webp))
- **Source file:** `STH_romulan_flavour_events.txt`

## Description

Captain \[Root.GetLeaderName\] is shackled and led swiftly into a small room before being thrown the floor near a dark clothed operative of the Tal Shiar.

'This won't be a... standard inquiry, Captain' the operative sneers, as she manhandles the Captain into the chair. A large thump to the back of the head knocks the Captain unconscious.

'Failure to follow directives, overzealousness in carrying orders out, delay in carrying out orders...' False statements wash over Captain \[Root.GetLeaderName\] as bright lights flash upon him and the probing with Romulan mind probes continue causing him immense suffering throughout the day.

Days later Captain \[Root.GetLeaderName\] awakens, gasping for breath. The Tal Shiar colonel turns and says

'This will all be over if you just tell me the name of the traitor in the Continuing Committee, who contacted you.'

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"officer"*

## Options (1)

1. There are five lights.

## Option 1 of 1: There are five lights.

Button text key: `STH_romulan_flavour.16.a`

### Effects

- **The leader:**
  - Gain trait: **Arrested Development**
- **The owner:**
  - Tiny Fixed Unity Cost: **yes**

## Triggered By (1)

Events that fire this event:

- [Tal Shiar Investigation](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.14.md) (`STH_romulan_flavour.14`) - via option 1 "This is preposterous!"

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_romulan_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.10.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_romulan_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.10.md)
- depth 1: [Tal Shiar Investigation](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.11.md) (`STH_romulan_flavour.11`)
- depth 1: [Tal Shiar Investigation](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.14.md) (`STH_romulan_flavour.14`)
- depth 2: [Tal Shiar Trial](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.12.md) (`STH_romulan_flavour.12`)
- depth 2: [Tal Shiar Trial](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.13.md) (`STH_romulan_flavour.13`)
- depth 2: [Tal Shiar Trial](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.15.md) (`STH_romulan_flavour.15`)
- depth 2: [Tal Shiar Trial](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.16.md) (`STH_romulan_flavour.16`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
