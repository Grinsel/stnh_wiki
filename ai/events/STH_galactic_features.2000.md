# Extensive Deposits

- **Type:** Event
- **ID:** `STH_galactic_features.2000`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.2000](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.2000)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Extensive Deposits (text key `STH_galactic_features.2000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_janusVI` ([image](https://www.stnewhorizons.org/pictures/janusVI.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

The \[Root.GetFleetName\]'s survey of \[From.GetName\] has revealed the presence of extensive pergium deposits deep below the surface of the barren world.

While conventional mining techniques would be insufficient to exploit the deposits, engineers aboard the \[Root.GetFleetName\] believe they can be accessed with a modest investment in time and equipment.

Enables Special: Expand Mining Operations decision on \[From.GetName\] once an outpost has been built.

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Has Carrier Flag: Janus Vi

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_galactic_features.2000.a`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_survey_planet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
