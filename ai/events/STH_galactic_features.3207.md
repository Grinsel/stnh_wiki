# Time to Party

- **Type:** Event
- **ID:** `STH_galactic_features.3207`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3207](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3207)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Time to Party (text key `STH_galactic_features.3207.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_party_time` ([image](https://www.stnewhorizons.org/pictures/party_time.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

On arrival at \[starbase_meeting_point.GetName\] \[party_leader_3.GetName\] joins the celebration as it is in full swing, laughing and enjoying the company of their fellow officers. Beckoned over by \[party_leader_1.GetName\] and \[party_leader_2.GetName\] now the celebration can begin!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Set Timed Ship Flag:**
  - Flag: Party Ship 3
  - `days = 180`
- **The owner:**
  - Set country flag *"party_invites_3"* (360 days)
  - **Random Owned Starbase:**
    - **Where:**
      - Has Starbase Flag: Starbase Meeting Point
    - Remember this as target *"starbase_location"*
- **The leader:**
  - Set leader flag *"party_leader_3"*
  - Remember this as target *"party_leader_3"*
  - +100 Add Experience

## Options (1)

1. Time to enjoy.

## Option 1 of 1: Time to enjoy.

Button text key: `STH_galactic_features.3207.a`

### Effects

- **The fleet:**
  - Set Event Locked: **yes**
  - **Set Timed Fleet Flag:**
    - Flag: Party Ship
    - `days = 180`
- **The owner:**
  - Trigger event [STH_galactic_features.3213](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3213.md) after 360 days
- **The owner:**
  - **Pick a random owned ship:**
    - **Where:**
      - Ship flag *"party_ship_1"* is set
    - **The owner:**
      - Trigger event [STH_galactic_features.3210](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3210.md) after 3 days

### Triggers events

- [A celebration to remember](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3210.md) (`STH_galactic_features.3210`)
- [`STH_galactic_features.3213`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3213.md)

### Flags set

`party_ship`

## Triggers (2)

Events this event fires:

- [A celebration to remember](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3210.md) (`STH_galactic_features.3210`) - from option 1
- [`STH_galactic_features.3213`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3213.md) - from option 1

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Command Level Social](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3201.md) (`STH_galactic_features.3201`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Command Level Social](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3201.md) (`STH_galactic_features.3201`)
- depth 1: [A celebration to remember](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3210.md) (`STH_galactic_features.3210`)
- depth 1: [`STH_galactic_features.3213`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3213.md)
- depth 2: [A good night after all](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3205.md) (`STH_galactic_features.3205`)
- depth 2: [A disappointing night](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3206.md) (`STH_galactic_features.3206`)
- depth 2: [Time to Party](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3207.md) (`STH_galactic_features.3207`) <- **this event**
- depth 2: [Time to Party](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3203.md) (`STH_galactic_features.3203`)
- depth 3: [Entry Refused](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3204.md) (`STH_galactic_features.3204`)

## Flags set by this event

`party_invites_3`, `party_leader_3`, `party_ship`, `party_ship_3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
