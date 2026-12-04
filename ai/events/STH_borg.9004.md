# Science Ship Assimilated

- **Type:** Event
- **ID:** `STH_borg.9004`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.9004](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.9004)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** Science Ship Assimilated (text key `STH_borg.9004.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_assimilationShip1` ([image](https://www.stnewhorizons.org/pictures/assimilation1.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

\[Root.GetRulerTitle\] we have worrying news from the \[borg_science_ship.GetName\], we have lost all communications from the ship, the last transmission we received was an update log and then a broken communication from the ship. It appears they attempted to bring a number of dead drones back onboard the \[borg_science_ship.GetName\] for further study.

Worryingly the last message we received was a broken distress call from the second officer reporting that \[borg_facility_leader.GetName\] had been assimilated and that the Borg now controlled over 95% of the ship. All communications have been lost since that point and we can only assume the ship has been assimilated by the Borg!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"borg_science_ship"*
- **The leader:**
  - Remember this as target *"borg_facility_leader"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_borg_collective"* is set
  - Trigger event [STH_borg.9006](https://www.stnewhorizons.org/ai/events/STH_borg.9006.md) after 3 days

## Options (1)

1. This is a disaster!

## Option 1 of 1: This is a disaster!

Button text key: `STH_borg.9004.a`

### Effects

- **The leader:**
  - Gain trait: **Assimilated**
  - Transfer ownership to: Target "borgCollective"
- **The fleet:**
  - Transfer ownership to: Target "borgCollective"

## Triggers (1)

Events this event fires:

- [Assimilation Complete](https://www.stnewhorizons.org/ai/events/STH_borg.9006.md) (`STH_borg.9006`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Science Ship Assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.9004.md) (`STH_borg.9004`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Science Ship Assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.9004.md) (`STH_borg.9004`) <- **this event**
- depth 1: [Assimilation Complete](https://www.stnewhorizons.org/ai/events/STH_borg.9006.md) (`STH_borg.9006`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
