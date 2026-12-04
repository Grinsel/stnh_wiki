# Rock Potential

- **Type:** Event
- **ID:** `anomaly.290`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.290](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.290)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Rock Potential (text key `anomaly.290.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

\[From.GetName\] is exceptionally rich in minerals.

Minerals that are, unfortunately, of no use to us. However, Science Officer \[Root.GetLeaderName\] believes the many elements in the crust of \[From.GetName\] can be transformed into potentially more useful forms through positron bombardment.

The \[Root.GetName\] has requests that the \[Root.Owner.GetName\] set aside 1000 Energy Credits for the purposes of this project.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**

## Options (2)

1. No. No, we will not.
2. Very well, ready the positron charges.

## Option 1 of 2: No. No, we will not.

Button text key: `anomaly.290.a`

## Option 2 of 2: Very well, ready the positron charges.

Button text key: `anomaly.290.b`

### Shows if

The option is only shown if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 100

### Effects

- **The owner:**
  - Small Fixed Energy Cost: **yes**
- **The source:**
  - **Enable special project:**
    - Name: Positron Bombardment
    - Location: This
    - Owner: Root

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
