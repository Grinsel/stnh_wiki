# STH_bajoran_flavour.199

- **Type:** Event
- **ID:** `STH_bajoran_flavour.199`
- **Listed in:** [Events > STH_bajoran_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_flavour&selectedEvent=STH_bajoran_flavour.199](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_flavour&selectedEvent=STH_bajoran_flavour.199)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_flavour` (faction: bajoran, category: misc, 7 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_bajoran_flavour_events.txt`

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: more than 210
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: more than 74
- **Any one of:**
  - Country flag *"bajoran_republic"* is set
  - **For any subject where:**
    - Country flag *"bajoran_republic"* is set
- **Not:** Country flag *"cardassian_union"* is set
- **Any Planet Within Border:**
  - Has Carrier Flag: Bajor

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Bajor
  - **Carrier Event:**
    - Id: STH Bajoran Flavour.200
    - `days = 100`
    - +100

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_decade_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
