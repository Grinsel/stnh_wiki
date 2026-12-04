# Deep Space Stations

- **Type:** Event
- **ID:** `STH_technology.1605`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1605](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1605)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** Deep Space Stations (text key `STH_technology.1605.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_starbase74` ([image](https://www.stnewhorizons.org/pictures/starbase74.webp))
- **Source file:** `STH_technology_events.txt`

## Description

We have now researched the technology to enable us to build Deep Space Stations. These facilities provide powerful defensive locations in orbit of stars, planets or planetary bodies, but due to the resources required to maintain them we can only build a maximum of 10 facilities, with one per system.

Dev Note: Before building your first facility make sure that you have designed and saved a station design via the ship designer. Deep Space Stations are constructed via the megastructure build menu from construction ships.

Stations can be upgraded via the same megastructure build menu, as long as you have first upgraded the design in the Ship Designer Menu. This feature is a WIP.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Last Increased Tech: Large Scale Space Manufacturing
- Is Playable Borg Country: **no**
- Is Tng Era: **no**

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
