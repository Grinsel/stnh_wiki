# Fall of the Trees

- **Type:** Event
- **ID:** `colony.5`
- **Listed in:** [Events > colony](https://www.stnewhorizons.org/ai/events/groups/colony.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=colony&selectedEvent=colony.5](https://www.stnewhorizons.org/events.html?namespace=colony&selectedEvent=colony.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `colony` (faction: generic, category: colony, 16 events)
- **Title:** Fall of the Trees (text key `colony.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `GFX_evt_alien_nature` ([image](https://www.stnewhorizons.org/pictures/alien_nature.webp))
- **Source file:** `colony_events.txt`

## Description

Many settlements and lives were lost to the rampaging trees on \[From.From.GetName\], but we managed to push them back and exterminate the last of their kind. Squads equipped with flamethrowers are making absolutely certain that no trees are overlooked this time.

## Trigger Conditions

The event can only fire if:

- Country flag *"burned_forests_rampaged"* is set
- **FROMFROM:**
  - Has Carrier Flag: Burned Forests Rampaged Planet

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"burned_forests_rampaged_country"*
- **FROMFROM:**
  - Remove planet flag *"burned_forests_rampaged_planet"*

## Options (1)

1. That should teach them.

## Option 1 of 1: That should teach them.

Button text key: `colony.5.a`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_colony_defenders_win`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
