# The Brightest Star

- **Type:** Event
- **ID:** `STH_brightest_star.201`
- **Listed in:** [Events > STH_brightest_star](https://www.stnewhorizons.org/ai/events/groups/sth-brightest-star.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_brightest_star&selectedEvent=STH_brightest_star.201](https://www.stnewhorizons.org/events.html?namespace=STH_brightest_star&selectedEvent=STH_brightest_star.201)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_brightest_star` (faction: generic, category: anomaly, 14 events)
- **Title:** The Brightest Star (text key `STH_brightest_star.201.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_kaminar1` ([image](https://www.stnewhorizons.org/pictures/kaminar.webp))
- **Source file:** `STH_anomaly_brightestStar.txt`

## Description

\[Root.GetLeaderName\], our long range sensors have detected weapons fire on the surface of the planet Kaminar, it looks like the Ba'ul did pick up the signal sent by the Kelpien and have taken their wrath out on the entire village. It seems like none survived, our sensor buoys are now out of power, but apparently we will be seeing nothing more from the Kelpiens on the surface.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: STH Kaminar Kelpien Flag
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - Kill Single Pop: **yes**

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **The leader:**
  - +250 Add Experience
- **The owner:**
  - Small Fixed Influence Cost: **yes**

## Triggered By (3)

Events that fire this event:

- [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.1.md) (`STH_brightest_star.1`) - via option 3 "Inform the Ba'ul that they have a traitor."
- [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.2.md) (`STH_brightest_star.2`) - via option 1 "Understood."
- [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.3.md) (`STH_brightest_star.3`) - via option 1 "Start the rescue mission."

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.1.md) (`STH_brightest_star.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.1.md) (`STH_brightest_star.1`)
- depth 1: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.2.md) (`STH_brightest_star.2`)
- depth 1: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.201.md) (`STH_brightest_star.201`) <- **this event**
- depth 1: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.3.md) (`STH_brightest_star.3`)
- depth 2: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.12.md) (`STH_brightest_star.12`)
- depth 2: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.4.md) (`STH_brightest_star.4`)
- depth 3: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.13.md) (`STH_brightest_star.13`)
- depth 3: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.10.md) (`STH_brightest_star.10`)
- depth 3: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.5.md) (`STH_brightest_star.5`)
- depth 3: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.6.md) (`STH_brightest_star.6`)
- depth 4: [The First Kelpien to enter service](https://www.stnewhorizons.org/ai/events/STH_brightest_star.20.md) (`STH_brightest_star.20`)
- depth 4: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.11.md) (`STH_brightest_star.11`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
