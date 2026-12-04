# Asteroid Fossils

- **Type:** Event
- **ID:** `anomaly.15`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.15](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.15)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Asteroid Fossils (text key `anomaly.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `anomaly_events_1.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Fossils from what appears to be several species of aquatic animals have been found on the barren and airless surface of \[From.GetName\]. There are indications that the surrounding asteroid belt was created from the remains of a shattered planet, and these findings seem to confirm that theory. Judging by the fossils, the planet supported life and was at least partially covered by water.

## Description variant 2 of 2

Fossils from what appears to be several species of aquatic lifeforms have been found on the barren and airless surface of \[From.GetName\]. There are indications that the surrounding asteroid belt was created from the remains of a shattered planet, and these findings seem to confirm that theory. Calculations via the fossils indicate this planet once supported life and was at least partially covered by water.

## Options (1)

1. Fascinating.

## Option 1 of 1: Fascinating.

Button text key: `FASCINATING`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 12`
    - `min = 250`
    - `max = 100000`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
