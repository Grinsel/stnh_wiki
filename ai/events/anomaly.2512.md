# Special Project Completed

- **Type:** Event
- **ID:** `anomaly.2512`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.2512](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.2512)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Special Project Completed (text key `PROJECT_COMPLETE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `anomaly_events_1.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Lead \[Owner.GetScientist\] \[Root.GetLeaderName\] has returned from the expedition that studied the rich biosphere in the seas beneath the ice mantle of \[From.From.GetName\]. Several large species native to the lower regions of the global sea have been found to produce a unique, inorganic molecule with immense healing properties. If this molecule is successfully harvested in large enough quantities, it could revolutionize the field of medical science, and may even have industrial applications!

**Condition** (this text is used if):

- **The owner:**
  - **Not:** Has authority type **Machine Intelligence**

## Description variant 2 of 2

Lead \[Owner.GetScientist\] \[Root.GetLeaderName\] has returned from the expedition that studied the biosphere in the seas beneath the ice mantle of \[From.From.GetName\]. Several large species native to the lower regions of the global sea have been found to produce a unique, inorganic molecule with immense healing properties.

If this molecule is successfully harvested in large enough quantities, it could revolutionize medical care for our beloved bio-trophies, and may even have industrial applications!

**Condition** (this text is used if):

- **The owner:**
  - Has authority type **Machine Intelligence**

## Options (1)

1. Interesting.

## Option 1 of 1: Interesting.

Button text key: `INTERESTING`

### Effects

- **The leader:**
  - +200 Add Experience
- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 18`
    - `min = 350`
    - `max = 100000`
- **FROMFROM:**
  - Add deposit: **Ancient Wreckage**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
