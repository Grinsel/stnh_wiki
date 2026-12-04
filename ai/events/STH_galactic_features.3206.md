# A disappointing night

- **Type:** Event
- **ID:** `STH_galactic_features.3206`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3206](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3206)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** A disappointing night (text key `STH_galactic_features.3206.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_party_nobar` ([image](https://www.stnewhorizons.org/pictures/party_nobar.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

Unable to find another venue, the Captain and \[party_leader_2.GetHerHis\] guests decide that the outing is over. Each of them feeling it has been a waste of a trip, they return to their vessel and prepare to head off on their next assignment.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"party_leader_2"*
  - +50 Add Experience

## Options (1)

1. A disappointing night.

## Option 1 of 1: A disappointing night.

Button text key: `STH_galactic_features.3206.a`

### Effects

- **The leader:**
  - Remove leader flag *"party_leader_2"*
  - **Add Timed Trait:**
    - Trait: Well Rested
    - `days = 360`
  - +250 Add Experience
- **The owner:**
  - **Pick a random owned ship:**
    - **Where:**
      - Ship flag *"party_ship_1"* is set
    - **The owner:**
      - Trigger event [STH_galactic_features.3210](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3210.md) after 3 days

### Triggers events

- [A celebration to remember](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3210.md) (`STH_galactic_features.3210`)

## Triggered By (1)

Events that fire this event:

- [Entry Refused](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3204.md) (`STH_galactic_features.3204`) - via option 2 "Return to the ship."

## Triggers (1)

Events this event fires:

- [A celebration to remember](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3210.md) (`STH_galactic_features.3210`) - from option 1

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Command Level Social](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3201.md) (`STH_galactic_features.3201`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Command Level Social](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3201.md) (`STH_galactic_features.3201`)
- depth 1: [A celebration to remember](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3210.md) (`STH_galactic_features.3210`)
- depth 1: [`STH_galactic_features.3213`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3213.md)
- depth 2: [A good night after all](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3205.md) (`STH_galactic_features.3205`)
- depth 2: [A disappointing night](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3206.md) (`STH_galactic_features.3206`) <- **this event**
- depth 2: [Time to Party](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3207.md) (`STH_galactic_features.3207`)
- depth 2: [Time to Party](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3203.md) (`STH_galactic_features.3203`)
- depth 3: [Entry Refused](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3204.md) (`STH_galactic_features.3204`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
