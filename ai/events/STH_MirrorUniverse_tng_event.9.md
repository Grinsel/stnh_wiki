# The Vengeance

- **Type:** Event
- **ID:** `STH_MirrorUniverse_tng_event.9`
- **Listed in:** [Events > STH_MirrorUniverse_tng_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-tng-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.9](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.9)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_tng_event` (faction: mirror, category: misc, 44 events)
- **Title:** The Vengeance (text key `STH_MirrorUniverse_tng_event.9.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_vengeance` ([image](https://www.stnewhorizons.org/pictures/vengeance.webp))
- **Source file:** `STH_MirrorUniverse_tng_events.txt`

## Description

Arriving at the site of a great battle, the search teams immediately set to work looking for their target against the hulls of wrecked starships. Historic records list this as a great battle for the Terran Empire, against a mysterious foe called 'Khan' who claimed to have come from another version of this universe.

At the centre of the battlefield the prize awaits, the magnificent Vengeance, the great warship of Khan himself. The ship is adrift but salvageable.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Terran Ship Search Location
  - Remember this as target *"search_location"*

## Options (2)

1. Recover the ship.
2. Abandon the ship.

## Option 1 of 2: Recover the ship.

Button text key: `STH_MirrorUniverse_tng_event.8.a`

### Effects

- Gain Alloys -200, Dilithium -20, Deuterium -25
- **Give Technology:**
  - Tech: Vengeance reverse engineering
  - Message: **yes**
- **Give Technology:**
  - Tech: The NX Project
  - Message: **no**
- ***Behind the scenes:***
  - Trigger event [STH_MirrorUniverse_tng_event.11](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.11.md) after 30 days (random delay up to 5 days)
- **Create a new fleet:**
  - Name: ISS Vengeance
  - **Settings:**
    - Can Change Composition: **yes**
    - Can Change Leader: **yes**
  - **Effect:**
    - Transfer ownership to: Target "terran empire"
    - Set fleet flag *"legend_vengeance"*
    - Remember this as target *"legend_vengeance"*
    - **Create a new ship:**
      - Name: ISS Vengeance
      - Random Existing Design: Dreadnought
      - Graphical Culture: Terran
      - Prefix: **yes**
    - **Set Location:**
      - **Target:** event_target:search_location
      - +5 Distance
      - +100 Angle
- **The newly created ship:**
  - Set ship flag *"ISS_vengeance"*
  - Apply modifier **"USS Vengeance"** for -1 days
  - Set ship flag *"legend_ship"*
  - Set ship flag *"hero_ship"*

### Triggers events

- [A Mirror Reforged](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.11.md) (`STH_MirrorUniverse_tng_event.11`)

### Flags set

`hero_ship`, `ISS_vengeance`, `legend_ship`, `legend_vengeance`

## Option 2 of 2: Abandon the ship.

Button text key: `STH_MirrorUniverse_tng_event.8.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_MirrorUniverse_tng_event.11](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.11.md) after 30 days (random delay up to 5 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [A Mirror Reforged](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.11.md) (`STH_MirrorUniverse_tng_event.11`)

## Triggered By (1)

Events that fire this event:

- [Lost Relic of the Empire](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.7.md) (`STH_MirrorUniverse_tng_event.7`) - via option 2 "Bring me this ship."

## Triggers (1)

Events this event fires:

- [A Mirror Reforged](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.11.md) (`STH_MirrorUniverse_tng_event.11`) - from option 1, option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng_mu.11`](https://www.stnewhorizons.org/ai/events/STH_tng_mu.11.md)
- depth 4: [Mysterious Contact](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.1.md) (`STH_MirrorUniverse_tng_event.1`)
- depth 5: [`STH_MirrorUniverse_tng_event.2`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.2.md)
- depth 6: [Admiral Kirk!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.3.md) (`STH_MirrorUniverse_tng_event.3`)
- depth 7: [Lost Relic of the Empire](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.7.md) (`STH_MirrorUniverse_tng_event.7`)
- depth 8: [The Vengeance](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.9.md) (`STH_MirrorUniverse_tng_event.9`) <- **this event**

## Flags set by this event

`hero_ship`, `ISS_vengeance`, `legend_ship`, `legend_vengeance`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
