# STH_fix.72

- **Type:** Event
- **ID:** `STH_fix.72`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.72](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.72)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fix` (faction: generic, category: misc, 241 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_fixes.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"naval_museum_diplomacy_engaged"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"starfleet_naval_museum_country"* is set
  - Set Country Type: Naval Museum
  - **Set Subject Of:**
    - Who: Root
    - Preset: Naval Shipyard
  - **Set Faction Hostility:**
    - Become hostile towards no
  - Set Country Type: Naval Museum
  - Force Remove Civic: Great House
  - Force Remove Civic: Great Houses

## Triggered By (1)

Events that fire this event:

- [`STH_fix.71`](https://www.stnewhorizons.org/ai/events/STH_fix.71.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_fix.71`](https://www.stnewhorizons.org/ai/events/STH_fix.71.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_fix.71`](https://www.stnewhorizons.org/ai/events/STH_fix.71.md)
- depth 1: [`STH_fix.72`](https://www.stnewhorizons.org/ai/events/STH_fix.72.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
