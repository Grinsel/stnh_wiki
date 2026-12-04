# Galactic Market: Station Moved

- **Type:** Event
- **ID:** `action.103`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.103](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.103)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** Galactic Market: Station Moved (text key `action.103.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:galactic_market_station`
- **Picture:** `GFX_evt_financial_instruments` ([image](https://www.stnewhorizons.org/pictures/financial_instruments.webp))
- **Source file:** `on_action_events.txt`

## Description

Following loss of contact with their former hub, the galactic merchant community has chosen to establish a new station within our borders.

## Options (1)

1. OK

## Option 1 of 1: OK

Button text key: `OK`

**Tooltip:** *Galactic Market Station established in the \[galactic_market_station.solar_system.GetName\] system* (key `established_galactic_market_station`)

## Triggered By (1)

Events that fire this event:

- [`action.102`](https://www.stnewhorizons.org/ai/events/action.102.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`action.102`](https://www.stnewhorizons.org/ai/events/action.102.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`action.102`](https://www.stnewhorizons.org/ai/events/action.102.md)
- depth 1: [Galactic Market: Station Moved](https://www.stnewhorizons.org/ai/events/action.103.md) (`action.103`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
