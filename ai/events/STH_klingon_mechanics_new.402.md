# STH_klingon_mechanics_new.402

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.402`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.402](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.402)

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

- Country type is **Great House**
- **For any owned fleet where:**
  - Fleet flag *"great_house_shipyard"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every owned fleet:**
  - **Where:**
    - Fleet flag *"great_house_shipyard"* is set
  - **Rename:**
    - Key: $1$ Shipyard
    - Variable String: \\\[This.Owner.GetName\]

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_game_start_country`
- `on_monthly_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
