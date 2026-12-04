# STH_suliban_mechanics.2

- **Type:** Event
- **ID:** `STH_suliban_mechanics.2`
- **Listed in:** [Events > STH_suliban_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-suliban-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_suliban_mechanics&selectedEvent=STH_suliban_mechanics.2](https://www.stnewhorizons.org/events.html?namespace=STH_suliban_mechanics&selectedEvent=STH_suliban_mechanics.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_suliban_mechanics` (faction: generic, category: misc, 1 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_suliban_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"suliban_cabal"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Planet Haven
  - **The planet:**
    - Set Carrier Flag: Sulibam Helix Built

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
