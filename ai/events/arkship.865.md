# Nomadic Empire Sighted

- **Type:** Event
- **ID:** `arkship.865`
- **Listed in:** [Events > arkship](https://www.stnewhorizons.org/ai/events/groups/arkship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=arkship&selectedEvent=arkship.865](https://www.stnewhorizons.org/events.html?namespace=arkship&selectedEvent=arkship.865)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `arkship` (faction: generic, category: misc, 15 events)
- **Title:** Nomadic Empire Sighted (text key `arkship.865.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_nomad_default` ([image](https://www.stnewhorizons.org/pictures/nomad_default.webp))
- **Source file:** `nomads_arkship_events.txt`

## Description

A nomadic empire has breached our closed borders in the \[from.solar_system.GetName\] system. Although our sensors are actively tracking developments, its presence remains an unwelcome intrusion.

Their disregard for our territorial boundaries has not gone unnoticed, and our opinion of them has diminished accordingly.

## Options (1)

1. Let's keep them under supervision.

## Option 1 of 1: Let's keep them under supervision.

Button text key: `arkship.865.a`

## Triggered By (1)

Events that fire this event:

- [`arkship.860`](https://www.stnewhorizons.org/ai/events/arkship.860.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`arkship.860`](https://www.stnewhorizons.org/ai/events/arkship.860.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`arkship.860`](https://www.stnewhorizons.org/ai/events/arkship.860.md)
- depth 1: [Nomadic Empire Sighted](https://www.stnewhorizons.org/ai/events/arkship.865.md) (`arkship.865`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
