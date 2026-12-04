# A celebration to remember

- **Type:** Event
- **ID:** `STH_galactic_features.3210`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3210](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3210)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** A celebration to remember (text key `STH_galactic_features.3210.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_starbase74` ([image](https://www.stnewhorizons.org/pictures/starbase74.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Commanding a ship and crew is hard work and it is not often that \[party_leader_1.GetName\] and their crew get to relax and enjoy time away from their duties. Leaving the venue thoroughly refreshed and ready to tackle any challenge.

## Description variant 2 of 3

Commanding a ship and crew is hard work and it is not often that leaders such as \[party_leader_1.GetName\] and \[party_leader_2.GetName\] and their crews get to relax and enjoy time away from their duties. Leaving the venue thoroughly refreshed and ready to tackle any challenge.

## Description variant 3 of 3

Commanding a ship and crew is hard work and it has been a long time since \[party_leader_1.GetName\], \[party_leader_2.GetName\] and \[party_leader_3.GetName\] have had a chance to connect and share stories of their missions. Leaving the venue all three leaders and their crews are thoroughly refreshed and ready to tackle any challenge.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Random Owned Starbase:**
    - **Where:**
      - Has Starbase Flag: Starbase Meeting Point
    - Remember this as target *"starbase_location"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"party_ship_1"* is set
  - **The leader:**
    - +500 Add Experience
    - **Add Timed Trait:**
      - Trait: Well Rested
      - `days = 600`
  - **The fleet:**
    - Set Event Locked: **no**
  - Apply modifier **"A well rested crew"** for 700 days

## Options (1)

1. Back to work.

## Option 1 of 1: Back to work.

Button text key: `STH_galactic_features.3210.a`

### Effects

- **The owner:**
  - **If the following is true:**
    - Target "party leader 2" exists
  - **Then do:**
    - **Pick a random owned ship:**
      - **Where:**
        - Ship flag *"party_ship_2"* is set
      - **The fleet:**
        - Set Event Locked: **no**
      - Apply modifier **"A well rested crew"** for 700 days
  - **If the following is true:**
    - Target "party leader 3" exists
  - **Then do:**
    - **Pick a random owned ship:**
      - **Where:**
        - Ship flag *"party_ship_3"* is set
      - **The fleet:**
        - Set Event Locked: **no**
      - Apply modifier **"A well rested crew"** for 700 days

## Triggered By (4)

Events that fire this event:

- [Command Level Social](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3201.md) (`STH_galactic_features.3201`) - via option 2 "No one else is available."
- [A good night after all](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3205.md) (`STH_galactic_features.3205`) - via option 1 "A fantastic night."
- [A disappointing night](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3206.md) (`STH_galactic_features.3206`) - via option 1 "A disappointing night."
- [Time to Party](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3207.md) (`STH_galactic_features.3207`) - via option 1 "Time to enjoy."

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Command Level Social](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3201.md) (`STH_galactic_features.3201`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Command Level Social](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3201.md) (`STH_galactic_features.3201`)
- depth 1: [A celebration to remember](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3210.md) (`STH_galactic_features.3210`) <- **this event**
- depth 1: [`STH_galactic_features.3213`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3213.md)
- depth 2: [A good night after all](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3205.md) (`STH_galactic_features.3205`)
- depth 2: [A disappointing night](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3206.md) (`STH_galactic_features.3206`)
- depth 2: [Time to Party](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3207.md) (`STH_galactic_features.3207`)
- depth 2: [Time to Party](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3203.md) (`STH_galactic_features.3203`)
- depth 3: [Entry Refused](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3204.md) (`STH_galactic_features.3204`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
