# Ship Boarding in Process

- **Type:** Event
- **ID:** `STH_components.2003`
- **Listed in:** [Events > STH_components](https://www.stnewhorizons.org/ai/events/groups/sth-components.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.2003](https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.2003)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_components` (faction: generic, category: misc, 49 events)
- **Title:** Ship Boarding in Process (text key `STH_components.2003.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ship_boarding_maco` ([image](https://www.stnewhorizons.org/pictures/ship_boarding_maco.webp))
- **Source file:** `STH_component_events.txt`

## Description

Our troops from \[fromfromfrom.GetName\] have successfully managed to board \[fromfrom.GetName\] during our battle with \[from.GetName\]. Our troops will attempt to disable the vessel to gain a tactical advantage before escaping the ship.

## Trigger Conditions

The event can only fire if:

- **For any owned ship where:**
  - Is In Combat: **yes**
  - Has Boarding Component: **yes**

## Options (1)

1. Acknowledged.

## Option 1 of 1: Acknowledged.

Button text key: `STH_components.2003.a`

### Effects

- **The source's source:**
  - Apply modifier **"Ship Sabotaged"** for 60 days

## Triggered By (1)

Events that fire this event:

- [`STH_components.2001`](https://www.stnewhorizons.org/ai/events/STH_components.2001.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`STH_components.2000`](https://www.stnewhorizons.org/ai/events/STH_components.2000.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_components.2000`](https://www.stnewhorizons.org/ai/events/STH_components.2000.md)
- depth 1: [`STH_components.2001`](https://www.stnewhorizons.org/ai/events/STH_components.2001.md)
- depth 2: [Ship Boarding in Process](https://www.stnewhorizons.org/ai/events/STH_components.2003.md) (`STH_components.2003`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
