# Ship Approaching

- **Type:** Event
- **ID:** `STH_expedition_4.510`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.510](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.510)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Ship Approaching (text key `STH_expedition_4.510.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleettng_room` ([image](https://www.stnewhorizons.org/pictures/starfleettng_room.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

Captains Log: Captain \[sth_expedition_hero_Leader_1.GetName\] reporting in from our expedition. Whilst exploring a previously unclaimed region of space we have been approached by a vessel from \[expedition_4_tresspass_country.GetName\], they have not stated their intentions, but their demeanor is clearly not friendly.

## Trigger Conditions

The event can only fire if:

- Is Multiplayer: **no**
- **None of the following:**
  - Country flag *"sth_expedition_recalled"* is set
  - Country flag *"STH_expedition_4_510_cooldown"* is set
- Years passed: more than 20
- **For any relation where:**
  - Is independent
  - **None of these:**
    - Country type is **Agency**
    - Country type is **Primitive**
    - Country type is **Drone**
    - Country type is **Crystal**
  - **Opinion Level:**
    - Who: Root
    - Level: at most neutral

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
  - Remember this as target *"sth_expedition_hero_Leader_1"*
  - Remember this as target *"expo_leader"*
- **Random Relation:**
  - **Where:**
    - Is independent
    - Is not an Assimilator
    - Is Undine Empire: **no**
    - **None of these:**
      - Country type is **Agency**
      - Country type is **Primitive**
      - Country type is **Drone**
      - Country type is **Crystal**
    - **Opinion Level:**
      - Who: Root
      - Level: at most neutral
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 100000`
      - Has Closed Borders: Root
  - Set country flag *"expedition_4_tresspass_country"* (25 days)
  - Remember this as target *"expedition_4_tresspass_country"*
- Set country flag *"STH_expedition_4_510_cooldown"* (90 days)

## Options (1)

1. Battle stations!

## Option 1 of 1: Battle stations!

Button text key: `STH_expedition.510.a`

### Effects

- Trigger event [STH_expedition_4.511](https://www.stnewhorizons.org/ai/events/STH_expedition_4.511.md) after 1 days
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **25:**
      - Set country flag *"STH_expedition_4_511_a"* (5 days)
    - **25:**
      - Set country flag *"STH_expedition_4_511_b"* (5 days)
    - **25:**
      - Set country flag *"STH_expedition_4_511_c"* (5 days)
    - **25:**
      - Set country flag *"STH_expedition_4_511_d"* (5 days)

### Triggers events

- [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_expedition_4.511.md) (`STH_expedition_4.511`)

### Flags set

`STH_expedition_4_511_a`, `STH_expedition_4_511_b`, `STH_expedition_4_511_c`, `STH_expedition_4_511_d`

## Triggered By (1)

Events that fire this event:

- [`STH_expedition_4.426`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.426.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_expedition_4.511.md) (`STH_expedition_4.511`) - from option 1

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`STH_expedition_4.426`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.426.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_4.426`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.426.md)
- depth 1: [Ship Approaching](https://www.stnewhorizons.org/ai/events/STH_expedition_4.510.md) (`STH_expedition_4.510`) <- **this event**

## Flags set by this event

`expedition_4_tresspass_country`, `STH_expedition_4_510_cooldown`, `STH_expedition_4_511_a`, `STH_expedition_4_511_b`, `STH_expedition_4_511_c`, `STH_expedition_4_511_d`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
