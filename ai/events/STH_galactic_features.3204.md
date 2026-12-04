# Entry Refused

- **Type:** Event
- **ID:** `STH_galactic_features.3204`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3204](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3204)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Entry Refused (text key `STH_galactic_features.3204.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_party_reject` ([image](https://www.stnewhorizons.org/pictures/party_reject.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

At arriving at the front door of the venue, \[party_leader_2.GetName\] is greated by a dower looking bouncer, who checks a list and shakes their head refusing access to the venue. Despite several exclamations asking if they knew who \[party_leader_2.GetSheHe\] was, \[party_leader_2.GetName\] is forced to reluctantly give up.

Before they can return to their ship the first officer suggests they look for a local venue to try and salvage the night.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Set leader flag *"party_leader_2"*
  - Remember this as target *"party_leader_2"*
  - -10 Add Experience

## Options (2)

1. Look for another venue.
2. Return to the ship.

## Option 1 of 2: Look for another venue.

Button text key: `STH_galactic_features.3204.a`

### Effects

- **The leader:**
  - Remove leader flag *"party_leader_1"*
  - **Add Timed Trait:**
    - Trait: Stressed
    - `days = 360`
  - -20 Add Experience

## Option 2 of 2: Return to the ship.

Button text key: `STH_galactic_features.3204.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_galactic_features.3205](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3205.md) after 2 days
    - **50:**
      - Trigger event [STH_galactic_features.3206](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3206.md) after 2 days

### Triggers events

- [A good night after all](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3205.md) (`STH_galactic_features.3205`)
- [A disappointing night](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3206.md) (`STH_galactic_features.3206`)

## Triggers (2)

Events this event fires:

- [A good night after all](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3205.md) (`STH_galactic_features.3205`) - from option 2
- [A disappointing night](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3206.md) (`STH_galactic_features.3206`) - from option 2

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Command Level Social](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3201.md) (`STH_galactic_features.3201`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Command Level Social](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3201.md) (`STH_galactic_features.3201`)
- depth 1: [A celebration to remember](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3210.md) (`STH_galactic_features.3210`)
- depth 1: [`STH_galactic_features.3213`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3213.md)
- depth 2: [A good night after all](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3205.md) (`STH_galactic_features.3205`)
- depth 2: [A disappointing night](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3206.md) (`STH_galactic_features.3206`)
- depth 2: [Time to Party](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3207.md) (`STH_galactic_features.3207`)
- depth 2: [Time to Party](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3203.md) (`STH_galactic_features.3203`)
- depth 3: [Entry Refused](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3204.md) (`STH_galactic_features.3204`) <- **this event**

## Flags set by this event

`party_leader_2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
