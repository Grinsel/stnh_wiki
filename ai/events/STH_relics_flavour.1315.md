# Time Crystal Nurture

- **Type:** Event
- **ID:** `STH_relics_flavour.1315`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.1315](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.1315)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Time Crystal Nurture (text key `STH_relics_flavour.1315.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_timecrystal` ([image](https://www.stnewhorizons.org/pictures/time_crystal.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

Time crystals are a rare mineral native to only a few places within the galaxy, and are often heavily guarded. The power to manipulate time is a weapon unlike any other, and these crystals should be nurtured upon our planets rather than exploited.

After planting the time crystal device within an ancient cavern upon one of our worlds, it has begun to sprout - forming smaller but still viable time crystals out of nearby rock.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_relics_flavour.1315.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Has **Fanatic Spiritualist** ethic OR Has **Spiritualist** ethic
  - **Pick a random owned planet:**
    - **Where:**
      - Is not the capital
      - Is not the homeworld
      - **The star system:**
        - **Count System Planet:**
          - **Where:**
            - Is a colony
          - `count = 1`
    - Add deposit: **Time Crystals Cluster**

## Triggered By (1)

Events that fire this event:

- [Time Crystal Device](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1301.md) (`STH_relics_flavour.1301`) - via option 6 "Time crystals must be nurtured, not exploited."

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Time Crystal Device](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1301.md) (`STH_relics_flavour.1301`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time Crystal Device](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1301.md) (`STH_relics_flavour.1301`)
- depth 1: [Time Crystal Nurture](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1315.md) (`STH_relics_flavour.1315`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
