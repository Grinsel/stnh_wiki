# The Mirror Darkens

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.53`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.53](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.53)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** The Mirror Darkens (text key `STH_MirrorUniverse_event.53.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_tholian_base` ([image](https://www.stnewhorizons.org/pictures/tholian_base.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

Imperial Starfleet has deemed this mission of utmost importance and recommends you send your most experienced ship and crew. Are you sure you wish to proceed with this ship and crew?

## Options (2)

1. Let's reconsider.
2. Make it so.

## Option 1 of 2: Let's reconsider.

Button text key: `STH_MirrorUniverse_event.53.a`

### Effects

- ***Behind the scenes:***
  - **Abort Special Project:**
    - Type: Capture Starship
    - Location: Event Target:TholianBasePos
  - **Enable special project:**
    - Name: Capture Starship
    - Location: Event Target:TholianBasePos

## Option 2 of 2: Make it so.

Button text key: `STH_MirrorUniverse_event.53.b`

## Triggered By (1)

Events that fire this event:

- [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.52.md) (`STH_MirrorUniverse_event.52`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.52.md) (`STH_MirrorUniverse_event.52`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.52.md) (`STH_MirrorUniverse_event.52`)
- depth 1: [The Mirror Darkens](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.53.md) (`STH_MirrorUniverse_event.53`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
