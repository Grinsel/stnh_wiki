# Shipboard Activities

- **Type:** Event
- **ID:** `STH_federation_flavour.605`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.605](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.605)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Shipboard Activities (text key `STH_federation_flavour.605.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_theatre1` ([image](https://www.stnewhorizons.org/pictures/theatre1.webp))
- **Source file:** `STH_federation_flavour_events.txt`

## Description

'You're starting to sound angry again. Maybe you need another treatment.'

'What I need is to get out of this cell. I've been locked in here for days. You've controlled my every move. You've told me what to eat, and what to think, and what to say, and then when I show a glimmer of independent thought, you strap me down! You inject me with drugs. You call it a treatment!'

The organisation of an amateur dramatics group aboard the \[Root.GetFleetName\] has proven a welcome distraction for the crew.

## Options (1)

1. A wonderful performance.

## Option 1 of 1: A wonderful performance.

Button text key: `STH_federation_flavour.604.a`

### Effects

- **The owner:**
  - Massive Fixed Unity Reward: **yes**
- **The leader:**
  - Gain trait: **Art Patron**
  - +100 Add Experience

## Triggered By (1)

Events that fire this event:

- [`STH_federation_flavour.603`](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.603.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [`STH_federation_flavour.603`](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.603.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_flavour.603`](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.603.md)
- depth 1: [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.605.md) (`STH_federation_flavour.605`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
