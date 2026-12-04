# STH_agency.7

- **Type:** Event
- **ID:** `STH_agency.7`
- **Listed in:** [Events > STH_agency](https://www.stnewhorizons.org/ai/events/groups/sth-agency.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.7](https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_agency` (faction: generic, category: misc, 41 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_agency_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Target "interspecies medical exchange" exists
- **For any country where:**
  - Country flag *"IME_member"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"IME_member"*
- Remove modifier **"Interspecies Medical Exchange"**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
