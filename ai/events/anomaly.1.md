# Coprolite Asteroid

- **Type:** Event
- **ID:** `anomaly.1`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.1](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Coprolite Asteroid (text key `anomaly.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `anomaly_events_1.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Although it is difficult to accept, all indications point towards asteroid \[From.GetName\] being a coprolite - a piece of fossilized feces from some kind of massive life form. It appears to be almost a billion years old, and much of the fossil's original organic composition has been replaced by mineral deposits. Our scientists are baffled as to what kind of creature could have produced something like this.

## Description variant 2 of 2

Although the Collective's data archives have examined it repeatedly, all calculations point towards asteroid \[From.GetName\] being coprolite - a piece of fossilized feces from some kind of massive life form. It appears to be almost a billion years old, and much of the fossil's original organic composition has been replaced by mineral deposits. The mineral deposits will be useful to the Collective.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**

## Options (1)

1. Remarkable.

## Option 1 of 1: Remarkable.

Button text key: `REMARKABLE`

### Effects

- ***Behind the scenes:***
  - **FROM:**
    - Apply modifier **"Coprolite Asteroid"** for -1 days
- **FROM:**
  - Set Deposit: Ancient Ruins

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
