# STH_romulan_flavour.1006

- **Type:** Event
- **ID:** `STH_romulan_flavour.1006`
- **Listed in:** [Events > STH_romulan_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.1006](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.1006)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_romulan_flavour` (faction: romulan, category: misc, 37 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_romulan_flavour_events.txt`

## Trigger Conditions

The event can only fire if:

- This scope exists
- **This scope:**
  - Has ascension perk **Cloak and Dagger**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remove modifier **"Romulan System Jamming"**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_system_lost`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
