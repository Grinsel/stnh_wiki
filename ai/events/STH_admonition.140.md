# The Romulan System Destroyed

- **Type:** Event
- **ID:** `STH_admonition.140`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.140](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.140)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** The Romulan System Destroyed (text key `STH_admonition.140.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulan_sun` ([image](https://www.stnewhorizons.org/pictures/romulan_sun.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

Our scans have confirmed what many knew was coming for months, the Romulan sun has gone Supernova destroying all life and habitable worlds within the system. The shockwave was felt as far away as Bolax and observable from across the galaxy. The loss of life is imaginable and the future of the Romulan Star Empire is now very uncertain.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"admonition_children_of_mars_complete"*

## Options (1)

1. OK.

## Option 1 of 1: OK.

Button text key: `STH_admonition.140.a`

## Triggered By (1)

Events that fire this event:

- [The Romulan System Destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.139.md) (`STH_admonition.139`) - via option 1 "We will rebuild."

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`)
- depth 1: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) (`STH_admonition.136`)
- depth 2: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.137.md) (`STH_admonition.137`)
- depth 3: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.138.md) (`STH_admonition.138`)
- depth 4: [The Romulan System Destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.139.md) (`STH_admonition.139`)
- depth 5: [The Romulan System Destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.140.md) (`STH_admonition.140`) <- **this event**

## Flags set by this event

`admonition_children_of_mars_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
