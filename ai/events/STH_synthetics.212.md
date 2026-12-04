# Coppelius Colony Destroyed

- **Type:** Event
- **ID:** `STH_synthetics.212`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.212](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.212)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** Coppelius Colony Destroyed (text key `STH_synthetics.211.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_coppeliusPlanet` ([image](https://www.stnewhorizons.org/pictures/coppeliusPlanet.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description

The colony has been obliterated and we are picking up no lifesigns from the surface. The Zhat Vash's mission is complete and our scientists believe that whatever message they sent was stopped in time, although we cannot be certain. The Admonition and the horror that would follow has been prevented.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Coppelius Planet
  - +100 Add Planet Devastation
  - **Random Owned Pop Group:**
    - Kill Single Pop: **yes**
  - **Random Owned Pop Group:**
    - Kill Single Pop: **yes**
  - **Random Owned Pop Group:**
    - Kill Single Pop: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"coppelius_council"* is set
  - Destroy country: yes

## Options (1)

1. Well done.

## Option 1 of 1: Well done.

Button text key: `STH_synthetics.211.a`

### Effects

- Gain Influence +500, Unity +150
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **70:**
    - **30:**
      - Trigger event [STH_synthetics.201](https://www.stnewhorizons.org/ai/events/STH_synthetics.201.md) after 360 days (random delay up to 30 days)

### Triggers events

- [Machine Invasions Begins](https://www.stnewhorizons.org/ai/events/STH_synthetics.201.md) (`STH_synthetics.201`)

## Triggers (1)

Events this event fires:

- [Machine Invasions Begins](https://www.stnewhorizons.org/ai/events/STH_synthetics.201.md) (`STH_synthetics.201`) - from option 1

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`)
- depth 1: [\[From.GetName\] Rejects the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.119.md) (`theFederation.119`)
- depth 2: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.1170.md) (`theFederation.1170`)
- depth 3: [\[From.GetName\] Joins the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.1171.md) (`theFederation.1171`)
- depth 4: [Federation Membership](https://www.stnewhorizons.org/ai/events/STH_observation.600.md) (`STH_observation.600`)
- depth 5: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1010.md) (`theFederation.1010`)
- depth 6: [The revolution ends](https://www.stnewhorizons.org/ai/events/STH_synthetics.55.md) (`STH_synthetics.55`)
- depth 7: [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.103.md) (`STH_synthetics.103`)
- depth 8: [Machine Invasions Begins](https://www.stnewhorizons.org/ai/events/STH_synthetics.200.md) (`STH_synthetics.200`)
- depth 9: [Machine Invasions Begins](https://www.stnewhorizons.org/ai/events/STH_synthetics.201.md) (`STH_synthetics.201`)
- depth 10: [Coppelius Colony Destroyed](https://www.stnewhorizons.org/ai/events/STH_synthetics.212.md) (`STH_synthetics.212`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
