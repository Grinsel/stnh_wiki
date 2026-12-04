# Peddling Radiation

- **Type:** Event
- **ID:** `anomaly.3075`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3075](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3075)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Peddling Radiation (text key `anomaly.3075.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_black_hole` ([image](https://www.stnewhorizons.org/pictures/black_hole.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

The readings picked up in the this system come - somewhat surprisingly - from \[From.GetName\] itself.

As black holes go it is fairly small, which could account for some of the unexpected radiation leaking from its event horizon. Science Officer \[Root.GetLeaderName\] believes that the black hole is on its way to "bleeding out" and will eventually disappear entirely - though it is difficult to say whether this process would be complete before the heat death of the universe.

Some gravitational upset in the hole's youth has rendered it - to quote \[Root.GetLeaderName\] - "wobbly," further increasing the flow of energy from its event horizon.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**

## Options (1)

1. There is much we could learn.

## Option 1 of 1: There is much we could learn.

Button text key: `anomaly.3075.a`

**Tooltip:** *\[From.GetName\]: +9* (key `anomaly.3075.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Add deposit: **Anomalous Readings**
    - Add deposit: **Anomalous Readings**
    - Add deposit: **Anomalous Readings**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
