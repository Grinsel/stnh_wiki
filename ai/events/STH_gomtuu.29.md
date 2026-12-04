# STH_gomtuu.29

- **Type:** Event
- **ID:** `STH_gomtuu.29`
- **Listed in:** [Events > STH_gomtuu](groups/sth-gomtuu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.29](https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.29)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gomtuu` (faction: generic, category: misc, 34 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_gomtuu_events.txt`

## Trigger Conditions

The event can only fire if:

- **FROM:**
  - Leader flag *"gomtuu_pirate_leader_trigger"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "Gomtuu Pirate dead"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"sth_gomtuu_visit"* is set
  - **Randomly choose one of:**
    - **50:**
      - *Log: "STH_gomtuu.29 - 19"*
      - Trigger event [STH_gomtuu.19](STH_gomtuu.19.md) after 20 days (random delay up to 10 days)
    - **50:**
      - Trigger event [STH_gomtuu.30](STH_gomtuu.30.md) after 20 days (random delay up to 10 days)
  - ***Behind the scenes:***
    - **Randomly choose one of:**
      - **10:**
      - **40:**
        - Trigger event [STH_gomtuu.25](STH_gomtuu.25.md) after 360 days (random delay up to 50 days)
      - **40:**
        - Trigger event [STH_gomtuu.26](STH_gomtuu.26.md) after 360 days (random delay up to 10 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_death`

## Triggers (4)

Events this event fires:

- [Gomtuu seeks revenge](STH_gomtuu.19.md) (`STH_gomtuu.19`) - from the event's own effects (not a specific option)
- [Gomtuu Returns](STH_gomtuu.25.md) (`STH_gomtuu.25`) - from the event's own effects (not a specific option)
- [Gomtuu worshipping Pirates?](STH_gomtuu.26.md) (`STH_gomtuu.26`) - from the event's own effects (not a specific option)
- [Gomtuu Defeats Pirates](STH_gomtuu.30.md) (`STH_gomtuu.30`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_gomtuu.7`](STH_gomtuu.7.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_gomtuu.7`](STH_gomtuu.7.md)
- depth 1: [Tin Man found safe](STH_gomtuu.8.md) (`STH_gomtuu.8`)
- depth 2: [Gomtuu seeks revenge](STH_gomtuu.19.md) (`STH_gomtuu.19`)
- depth 3: [`STH_gomtuu.29`](STH_gomtuu.29.md) <- **this event**

---

[Events index](index.md) | [All areas](../index.md)
