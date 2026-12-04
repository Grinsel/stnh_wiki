# Colony Lost!

- **Type:** Event
- **ID:** `action.87`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.87](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.87)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** Colony Lost! (text key `action.87.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_star_chart` ([image](https://www.stnewhorizons.org/pictures/star_chart.webp))
- **Source file:** `on_action_events.txt`

## Description

We have lost administrative control of \[From.GetName\] to \[new_planet_owner.GetName\], who controls the Starbase in the \[From.GetStarName\] system.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"cardassian_bajoran_occ_war"* is set

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
