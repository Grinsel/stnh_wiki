# Starfleet Ships of the Line

- **Type:** Event
- **ID:** `STH_traditions.81`
- **Listed in:** [Events > STH_traditions](https://www.stnewhorizons.org/ai/events/groups/sth-traditions.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_traditions&selectedEvent=STH_traditions.81](https://www.stnewhorizons.org/events.html?namespace=STH_traditions&selectedEvent=STH_traditions.81)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_traditions` (faction: generic, category: misc, 22 events)
- **Title:** Starfleet Ships of the Line (text key `STH_traditions.81.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_utopiaPlanitia` ([image](https://www.stnewhorizons.org/pictures/utopiaPlanitia.webp))
- **Source file:** `STH_tradition_events.txt`

## Description

You have unlocked the Starfleet Ships of the Line Tradition tree, this grants access to technology which unlocks new models of Starfleet ships, loosely based off the series of the same name. These ships are optional extras which add a bit of extra flavour to your fleets.

Each tradition unlocks a number of ships which then become available to add as research items via the Jupiter Station Research Megastructure (Science Station) once you reach the appropriate era.

Enjoy!

## Trigger Conditions

The event can only fire if:

- Is Tng Era: **no**
- Has adopted tradition **Tr Ufp Ships Adopt**
- Graphical Culture: In Federation

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"starfleet_ships_of_the_line"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tradition_picked`

## Flags set by this event

`starfleet_ships_of_the_line`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
