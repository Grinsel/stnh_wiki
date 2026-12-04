# Asteroid Collision

- **Type:** Event
- **ID:** `anomaly.55`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.55](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.55)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Asteroid Collision (text key `anomaly.55.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `anomaly_events_1.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Upon closer examination, we have discovered that a smaller asteroid consisting almost entirely of precious metals recently collided with \[From.GetName\]. This small but dense cache of metals was hidden just beneath the asteroid's surface, but now that it has been discovered it should be accessible to mining.

## Description variant 2 of 2

Upon closer examination, drones have discovered that a smaller asteroid consisting almost entirely of rare precious metals recently collided with \[From.GetName\]. A small, but dense, cache of metals was hidden just beneath the asteroid's surface, but now that it has been discovered, it is accessible to mining drones.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**

## Options (2)

1. A lucky find!
2. The minerals will service us.

## Option 1 of 2: A lucky find!

Button text key: `anomaly.55.a`

### Effects

- **FROM:**
  - Set Deposit: Ancient Mine

## Option 2 of 2: The minerals will service us.

Button text key: `anomaly.55.a.borg`

### Effects

- **Exclusive Trigger:**
  - **The owner:**
    - Is an Assimilator empire
- **FROM:**
  - Set Deposit: Ancient Mine

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
