# Ancient Manufactory

- **Type:** Event
- **ID:** `anomaly.3125`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3125](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3125)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Ancient Manufactory (text key `anomaly.3125.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

The orbital station appears to have once functioned as a mineral extraction and processing center for the asteroid, not wholly dissimilar from our own mining station designs.

Science Officer \[Root.GetLeaderName\] expects that a handful of engineers - ideally \[Root.Owner.GetSpeciesNamePlural\] already stationed on military vessels - just might be able to restore the station to working order.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Remember this as target *"shipowner"*
- **The star system:**
  - Remember this as target *"manufactory_system"*

## Options (3)

1. We have no interest in xeno wreckage.
2. Let us restore this station.
3. Better leave it alone.

## Option 1 of 3: We have no interest in xeno wreckage.

Button text key: `anomaly.3125.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic

### Effects

- **The owner:**
  - Large Fixed Influence Reward: **yes**

## Option 2 of 3: Let us restore this station.

Button text key: `anomaly.3125.b`

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Has **Fanatic Xenophobe** ethic

### Effects

- **The source:**
  - **Enable special project:**
    - Name: Mining Restoration
    - Location: This
    - Owner: Root.Owner

## Option 3 of 3: Better leave it alone.

Button text key: `anomaly.3125.c`

### Shows if

The option is only shown if:

- **The owner:**
  - **None of these:**
    - Has **Fanatic Xenophobe** ethic
    - Has **Xenophobe** ethic

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
