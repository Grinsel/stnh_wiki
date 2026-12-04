# Starship Disbanding and Recycling

- **Type:** Event
- **ID:** `STH_megastructures.20`
- **Listed in:** [Events > STH_megastructures](https://www.stnewhorizons.org/ai/events/groups/sth-megastructures.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_megastructures&selectedEvent=STH_megastructures.20](https://www.stnewhorizons.org/events.html?namespace=STH_megastructures&selectedEvent=STH_megastructures.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_megastructures` (faction: generic, category: misc, 14 events)
- **Title:** Starship Disbanding and Recycling (text key `STH_megastructures.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_starship_debris` ([image](https://www.stnewhorizons.org/pictures/starship_debris.webp))
- **Source file:** `STH_megastructure_events.txt`

## Description

We have now reached a technology level where we can now build a fleet disbanding centre. This megastructure will generate a small amount of resources for our empire, but its primary function will be to reclaim a small amount of resources from each ship that we disband to be re-used by our empire.

Our engineers will look focus on the core components of the ship and will help get the crews back into service as soon as possible.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Is Tng Era: **no**
- Last Increased Tech: Large Scale Space Manufacturing

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
