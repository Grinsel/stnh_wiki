# The ISS Charon

- **Type:** Event
- **ID:** `STH_MirrorUniverse_tng_event.8`
- **Listed in:** [Events > STH_MirrorUniverse_tng_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-tng-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.8](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.8)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_tng_event` (faction: mirror, category: misc, 44 events)
- **Title:** The ISS Charon (text key `STH_MirrorUniverse_tng_event.8.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_terran_charon` ([image](https://www.stnewhorizons.org/pictures/terran_charon.webp))
- **Source file:** `STH_MirrorUniverse_tng_events.txt`

## Description

As the search teams reach their destination, it seems their search has been in vain, but amongst the asteroids, a faint signal can be found.

The crews move deeper into the to discover the ISS Charon, pride of Emperor Georgiou's fleet! Her magnificent space frame appears to have tossed against the asteroid, as if propelled through time and space by some mysterious force, much of the reactor core is missing, but crucially the ship appears salvagable.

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
  - Tech: The Imperial Throne
  - Message: **yes**
- ***Behind the scenes:***
  - Trigger event [STH_MirrorUniverse_tng_event.11](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.11.md) after 30 days (random delay up to 5 days)
- **Create a new fleet:**
  - Name: ISS Charon
  - **Settings:**
    - Can Change Composition: **yes**
    - Can Change Leader: **yes**
  - **Effect:**
    - Transfer ownership to: ROOT
    - **Create a new ship:**
      - Name: ISS Charon
      - Random Existing Design: Mothership
      - Graphical Culture: Terran
      - Prefix: **no**
      - **Effect:**
        - Set ship flag *"ISS_charon"*
        - Set ship flag *"legend_ship"*
        - Set ship flag *"legend_charon"*
        - Set ship flag *"preset_reg"*
        - Set ship flag *"terran_hero_ship"*
        - Apply modifier **"Hero Vessel"** for -1 days
        - Apply modifier **"Dedicated Named Vessel"** for -1 days
        - Apply modifier **"Enterprise-C"** for -1 days
        - Set Ship Registry: **no**
        - +0.75 Reduce Hp Percent
    - Transfer ownership to: Target "terran empire"
    - **Set Location:**
      - **Target:** event_target:search_location
      - +5 Distance
      - +0 Angle

### Triggers events

- [A Mirror Reforged](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.11.md) (`STH_MirrorUniverse_tng_event.11`)

### Flags set

`ISS_charon`, `legend_charon`, `legend_ship`, `preset_reg`, `terran_hero_ship`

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
- depth 8: [The ISS Charon](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.8.md) (`STH_MirrorUniverse_tng_event.8`) <- **this event**

## Flags set by this event

`ISS_charon`, `legend_charon`, `legend_ship`, `preset_reg`, `terran_hero_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
