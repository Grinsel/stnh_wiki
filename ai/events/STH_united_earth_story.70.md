# The Expanse

- **Type:** Event
- **ID:** `STH_united_earth_story.70`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.70](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.70)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** The Expanse (text key `STH_united_earth_story.70.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_expanseHatchery1` ([image](https://www.stnewhorizons.org/pictures/expanseHatchery1.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

While searching for the location of the Xindi weapon, the Enterprise has detected the wreckage of a Xindi vessel on the surface of a class K world in the Uhrangei system. The vessel appears to be of Xindi-Insectoid design.

While there are no signs of active Xindi ships in the system, Captain \[xindi_probe_leader.GetName\] debates with the crew on the best course of action.

The First Officer recommends continuing the search for the weapon as initial scans suggest nothing of value survived, while the Tactical Officer suggests destroying the remains of the vessel prior to departure, in order to deny the Xindi of any potential salvage.

In opposition to both, the ship's Doctor urges an investigation to confirm whether or not any Insectoids survived the disaster.

**Condition** (this text is used if):

- Country flag *"expanseDegraAbandoned"* is set

## Description variant 2 of 2

While en route to the location of the Xindi weapon, the Enterprise has detected the wreckage of a Xindi vessel on the surface of a class K world in the Uhrangei system. The vessel appears to be of Xindi-Insectoid design.

While there are no signs of active Xindi ships in the system, Captain \[xindi_probe_leader.GetName\] debates with the crew on the best course of action.

The First Officer recommends continuing on to the weapon as initial scans suggest nothing of value survived, while the Tactical Officer suggests destroying the remains of the vessel prior to departure, in order to deny the Xindi of any potential salvage.

In opposition to both, the ship's Doctor urges an investigation to confirm whether or not any Insectoids survived the disaster.

**Condition** (this text is used if):

- Country flag *"expanseDegraPersuaded"* is set

## Options (3)

1. Ignore the wreckage.
2. Destroy the vessel from orbit.
3. Investigate the wreckage.

## Option 1 of 3: Ignore the wreckage.

Button text key: `STH_united_earth_story.70.a`

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - Country flag *"expanseDegraPersuaded"* is set
  - **Then do:**
    - Trigger event [STH_united_earth_story.49](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.49.md)
  - **Otherwise:**
    - Trigger event [STH_united_earth_story.50](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.50.md)

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.49.md) (`STH_united_earth_story.49`)
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.50.md) (`STH_united_earth_story.50`)

## Option 2 of 3: Destroy the vessel from orbit.

Button text key: `STH_united_earth_story.70.b`

### Effects

- ***Behind the scenes:***
  - Set country flag *"expanseHatcheryDestroyed"*
  - Trigger event [STH_united_earth_story.71](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.71.md)

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.71.md) (`STH_united_earth_story.71`)

### Flags set

`expanseHatcheryDestroyed`

## Option 3 of 3: Investigate the wreckage.

Button text key: `STH_united_earth_story.70.c`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - Trigger event [STH_united_earth_story.72](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.72.md)
    - **10:**
      - Trigger event [STH_united_earth_story.73](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.73.md)

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.72.md) (`STH_united_earth_story.72`)
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.73.md) (`STH_united_earth_story.73`)

## Triggered By (5)

Events that fire this event:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.44.md) (`STH_united_earth_story.44`) - via option 1 "Understood."
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.45.md) (`STH_united_earth_story.45`) - via option 1 "Excellent."
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.46.md) (`STH_united_earth_story.46`) - via option 1 "Understood."
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.47.md) (`STH_united_earth_story.47`) - via option 1 "Excellent."
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.48.md) (`STH_united_earth_story.48`) - via option 1 "Understood."

## Triggers (5)

Events this event fires:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.49.md) (`STH_united_earth_story.49`) - from option 1
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.50.md) (`STH_united_earth_story.50`) - from option 1
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.71.md) (`STH_united_earth_story.71`) - from option 2
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.72.md) (`STH_united_earth_story.72`) - from option 3
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.73.md) (`STH_united_earth_story.73`) - from option 3

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md); this event is at depth 14.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md)
- depth 1: [Alien Probe](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.14.md) (`STH_united_earth_story.14`)
- depth 2: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.15.md) (`STH_united_earth_story.15`)
- depth 3: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.16.md) (`STH_united_earth_story.16`)
- depth 4: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.17.md) (`STH_united_earth_story.17`)
- depth 5: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.30.md) (`STH_united_earth_story.30`)
- depth 6: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.31.md) (`STH_united_earth_story.31`)
- depth 7: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.32.md) (`STH_united_earth_story.32`)
- depth 8: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.35.md) (`STH_united_earth_story.35`)
- depth 9: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.36.md) (`STH_united_earth_story.36`)
- depth 10: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.39.md) (`STH_united_earth_story.39`)
- depth 11: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.40.md) (`STH_united_earth_story.40`)
- depth 12: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.43.md) (`STH_united_earth_story.43`)
- depth 13: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.44.md) (`STH_united_earth_story.44`)
- depth 14: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.70.md) (`STH_united_earth_story.70`) <- **this event**

## Flags set by this event

`expanseHatcheryDestroyed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
