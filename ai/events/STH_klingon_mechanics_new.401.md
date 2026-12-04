# STH_klingon_mechanics_new.401

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.401`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.401](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.401)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_mechanics2.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country type is **Great House** OR Country type is **Ufp Member World**
- Ship size is **Great House Starbase** OR Ship size is **Federation Member World Shipyard**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Starbase:**
  - **Set starbase module:**
    - +1 Slot
    - Module: Shipyard
- *Log: "Starbase Module added to \[This.GetName\]"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_built`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
