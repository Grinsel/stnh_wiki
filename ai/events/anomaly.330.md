# Extreme Storms

- **Type:** Event
- **ID:** `anomaly.330`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.330](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.330)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Extreme Storms (text key `anomaly.330.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_gas_giant` ([image](https://www.stnewhorizons.org/pictures/gas_giant.webp))
- **Source file:** `anomaly_events_1.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

\[From.GetName\] frequently experiences massive and extremely violent storm systems in its atmosphere. Several dozen persistent storms are visible from orbit, with winds often reaching speeds in excess of 700 m/s. The cause of these storms is not immediately apparent, as we have found nothing in the planet's climate model that would explain them. Studying this anomaly further is recommended.

## Description variant 2 of 2

\[From.GetName\] frequently experiences massive and extremely violent storm systems in its atmosphere. Several dozen persistent storms are visible from orbit, with winds often reaching speeds in excess of 700 m/s. The cause of these storms is not immediately apparent, as we have found nothing in the planet's climate model that would explain them. The Collective is interested in analyzing this anomaly.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**

## Options (1)

1. Interesting.

## Option 1 of 1: Interesting.

Button text key: `INTERESTING`

### Effects

- ***Behind the scenes:***
  - **FROM:**
    - Apply modifier **"Extreme Storms"** for -1 days
- **FROM:**
  - Set Deposit: Anomalous Readings

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
