# New Science structure available

- **Type:** Event
- **ID:** `STH_science.5000`
- **Listed in:** [Events > STH_science](https://www.stnewhorizons.org/ai/events/groups/sth-science.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_science&selectedEvent=STH_science.5000](https://www.stnewhorizons.org/events.html?namespace=STH_science&selectedEvent=STH_science.5000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_science` (faction: generic, category: misc, 29 events)
- **Title:** New Science structure available (text key `STH_science.5000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_satellite_in_orbit` ([image](https://www.stnewhorizons.org/pictures/satellite_in_orbit.webp))
- **Source file:** `STH_naval_science_events.txt`

## Description

Our sciences division has indicated that now is an appropriate time to build the planned dedicated science centre that has been in the planning stages for many months. The structure is available as a megastructure and will become our primary institute for scientific research.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set OR Country flag *"united_earth"* is set OR Country flag *"romulan_star_empire"* is set OR Country flag *"the_dominion"* is set OR Country flag *"klingon_empire"* is set
- Last Increased Tech: Advanced Scientific Method
- Has Tng Era Scenario: **no**

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
