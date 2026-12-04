# STH_war_diplomacy.1

- **Type:** Event
- **ID:** `STH_war_diplomacy.1`
- **Listed in:** [Events > STH_war_diplomacy](https://www.stnewhorizons.org/ai/events/groups/sth-war-diplomacy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_diplomacy&selectedEvent=STH_war_diplomacy.1](https://www.stnewhorizons.org/events.html?namespace=STH_war_diplomacy&selectedEvent=STH_war_diplomacy.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_diplomacy` (faction: generic, category: diplomacy, 4 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_war_diplomacy_events.txt`

## Trigger Conditions

The event can only fire if:

- Is the war leader
- **The source:**
  - Is Total War: **no**
  - **Attacker:**
    - Is the same as The root scope

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source -> Defender:**
  - Remember this as target *"sth_limited_war_diplomacy_war_defender"*
- Sth Start Limited War Diplomacy From War: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_war_beginning`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
