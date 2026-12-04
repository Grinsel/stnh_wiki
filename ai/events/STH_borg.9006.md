# Assimilation Complete

- **Type:** Event
- **ID:** `STH_borg.9006`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.9006](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.9006)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** Assimilation Complete (text key `STH_borg.9006.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_assimilationShip1` ([image](https://www.stnewhorizons.org/pictures/assimilation1.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

Assimilation Report Complete, drone reactivation successful. Tactical assets have successfully completed the assimiliation of \[borg_science_ship.GetName\] the vessel will now serve the collective.

## Options (1)

1. They will serve the collective.

## Option 1 of 1: They will serve the collective.

Button text key: `STH_borg.9006.a`

## Triggered By (1)

Events that fire this event:

- [Science Ship Assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.9004.md) (`STH_borg.9004`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Science Ship Assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.9004.md) (`STH_borg.9004`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Science Ship Assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.9004.md) (`STH_borg.9004`)
- depth 1: [Assimilation Complete](https://www.stnewhorizons.org/ai/events/STH_borg.9006.md) (`STH_borg.9006`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
