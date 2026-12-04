# Tribbles loose on \[kdf_tribble_ship.GetName\]

- **Type:** Event
- **ID:** `STH_tribbles.26`
- **Listed in:** [Events > STH_tribbles](https://www.stnewhorizons.org/ai/events/groups/sth-tribbles.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tribbles&selectedEvent=STH_tribbles.26](https://www.stnewhorizons.org/events.html?namespace=STH_tribbles&selectedEvent=STH_tribbles.26)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_tribbles` (faction: generic, category: anomaly, 17 events)
- **Title:** Tribbles loose on \[kdf_tribble_ship.GetName\] (text key `STH_tribbles.26.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_tribbleExperiment` ([image](https://www.stnewhorizons.org/pictures/tribbleExperiment.webp))
- **Source file:** `STH_anomaly_TroubleWithTribbles.txt`

## Description

A great dishonour has befallen \[kdf_klingon_tribble_leader.GetName\] and the crew of \[kdf_tribble_ship.GetName\], a handful of Tribbles managed to get onboard the ship, within the hour there were thousands of Tribbles squeaking their way across the ship. The name of the \[kdf_tribble_ship.GetName\] will be laughed in the great halls of Qo'noS. The best \[kdf_klingon_tribble_leader.GetName\] can hope for is the swift removal of these beasts from the ship.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- +0.25 Reduce Hp Percent
- Remember this as target *"kdf_tribble_ship"*
- **If the following is true:**
  - The leader exists
- **Then do:**
  - **The leader:**
    - **Set Timed Leader Flag:**
      - Flag: Tribble Dishonour
      - `days = 10`
    - Remember this as target *"kdf_klingon_tribble_leader"*

## Options (1)

1. The dishonour.

## Option 1 of 1: The dishonour.

Button text key: `STH_tribbles.26.a`

### Effects

- **The owner:**
  - Gain Influence -10
- **The owner:**
  - ***Behind the scenes:***
    - **Randomly choose one of:**
      - **60:**
      - **40:**
        - Trigger event [STH_tribbles.27](https://www.stnewhorizons.org/ai/events/STH_tribbles.27.md) after 5 days

### Triggers events

- [The Klingon and the Tribble](https://www.stnewhorizons.org/ai/events/STH_tribbles.27.md) (`STH_tribbles.27`)

## Triggers (1)

Events this event fires:

- [The Klingon and the Tribble](https://www.stnewhorizons.org/ai/events/STH_tribbles.27.md) (`STH_tribbles.27`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Tribbles loose on \[kdf_tribble_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_tribbles.26.md) (`STH_tribbles.26`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Tribbles loose on \[kdf_tribble_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_tribbles.26.md) (`STH_tribbles.26`) <- **this event**
- depth 1: [The Klingon and the Tribble](https://www.stnewhorizons.org/ai/events/STH_tribbles.27.md) (`STH_tribbles.27`)
- depth 2: [Death by Tribble](https://www.stnewhorizons.org/ai/events/STH_tribbles.28.md) (`STH_tribbles.28`)

## Flags set by this event

`tribble_dishonour`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
