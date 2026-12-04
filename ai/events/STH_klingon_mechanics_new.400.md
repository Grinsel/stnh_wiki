# STH_klingon_mechanics_new.400

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.400`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.400](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.400)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_mechanics2.txt`

## Trigger Conditions

The event can only fire if:

- Country type is **Great House** OR Country type is **Ufp Member World**
- **Not:** Country flag *"custom_shipyard_set"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Owned Starbase:**
  - **Set starbase module:**
    - +1 Slot
    - Module: Shipyard
- **Pick a random owned ship:**
  - **Where:**
    - Ship size is **Great House Starbase**
  - **Starbase:**
    - **Set starbase module:**
      - +1 Slot
      - Module: Shipyard
- Set country flag *"custom_shipyard_set"*

## Triggered By (3)

Events that fire this event:

- [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`) - via option 1 "Rule \[klingon_house_target_planet.GetName\] on behalf of the Empire.", option 2 "These planets remain with the Empire.", option 3 "There are no suitable worlds to govern right now."
- [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3025.md) (`STH_klingon_houses.3025`) - via option 1 "You are correct and shall rule this planet."
- [Planet Administration](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.101.md) (`STH_klingon_mechanics_new.101`) - via option 1 "\[planetChoice1.GetName\].", option 2 "\[planetChoice2.GetName\].", option 3 "\[planetChoice3.GetName\].", option 4 "\[planetChoice4.GetName\].", option 5 "\[planetChoice6.GetName\].", option 6 "\[planetChoice5.GetName\]."

## Event Chain

Part of a chain of 46 events linked by triggering. Chain start: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`)
- depth 1: [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md) <- **this event**

## Flags set by this event

`custom_shipyard_set`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
