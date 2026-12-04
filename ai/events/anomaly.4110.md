# Shifting Sands

- **Type:** Event
- **ID:** `anomaly.4110`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4110](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4110)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Shifting Sands (text key `anomaly.4110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_desert` ([image](https://www.stnewhorizons.org/pictures/desert_planet.webp))
- **Source file:** `anomaly_events_5.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The sand dunes of \[From.GetName\] are treacherous indeed. The fine grained sand runs almost like a liquid, making most landings an ordeal beyond measure.

However, our brilliant science team has found a solution thanks to some innovative thinking. A chemical solution, fabricated by Science Officer \[Root.GetLeaderName\], can be used to bind the sand in key locations, making the \[From.GetPlanetMoon\] easier to traverse.

**Condition** (this text is used if):

- **The leader:**
  - Has trait **Spark of Genius** OR Has trait **Expertise: New Worlds**

## Description variant 2 of 2

The sand dunes of \[From.GetName\] are treachearous indeed. The sand is so finely grained that it almost could be called a liquid, and it swallows anything that sets down upon it. Settling here would take a heavy toll on personnel as well as structures.

With time we could probably learn how to work around these conditions. As the saying went: "Eventually our castle would stand upon the old one."

**Condition** (this text is used if):

- **The leader:**
  - **None of these:**
    - Has trait **Spark of Genius**
    - Has trait **Expertise: New Worlds**

## Options (2)

1. Splendid!
2. Unfortunate.

## Option 1 of 2: Splendid!

Button text key: `SPLENDID`

**Tooltip:** *Adds the Liquid Sands modifier to \[From.GetName\]: Physics Research +6 Quicksand Basin +5* (key `anomaly.4110.a.tooltip`)

### Shows if

The option is only shown if:

- **The leader:**
  - Has trait **Spark of Genius** OR Has trait **Expertise: New Worlds**

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Apply modifier **"Liquid Sands"** for -1 days
    - Add deposit: **Quicksand Basin**
    - Add deposit: **Quicksand Basin**

## Option 2 of 2: Unfortunate.

Button text key: `UNFORTUNATE`

**Tooltip:** *Adds the Shifting Sands and Liquid Sands modifier to \[From.GetName\]: +3 Quicksand Basin +7* (key `anomaly.4110.b.tooltip`)

### Shows if

The option is only shown if:

- **The leader:**
  - **None of these:**
    - Has trait **Spark of Genius**
    - Has trait **Expertise: New Worlds**

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Apply modifier **"Shifting Sands"** for 1500 days
    - Apply modifier **"Liquid Sands"** for -1 days
    - Add deposit: **Quicksand Basin**
    - Add deposit: **Quicksand Basin**
    - Add deposit: **Quicksand Basin**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
