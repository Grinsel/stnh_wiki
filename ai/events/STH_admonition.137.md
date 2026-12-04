# Romulan star goes Supernova

- **Type:** Event
- **ID:** `STH_admonition.137`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.137](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.137)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Romulan star goes Supernova (text key `STH_admonition.137.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulan_sun` ([image](https://www.stnewhorizons.org/pictures/romulan_sun.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

The planet Remus has long suffered under its harsh upbringing, chained to its sibling in a death grip. Its final moments were swift as the solar shockwave hit the tortured world ripping the planet and giving it one final moment of freedom before exploding into a thousand pieces.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random system:**
  - **Where:**
    - Star flag *"romulan_homeworld"* is set
  - **The star system:**
    - **Every System Planet:**
      - **Where:**
        - Has Carrier Flag: Planet Remus
      - Destroy Colony: **yes**
      - Change Pc: Broken Planet

## Options (1)

1. Remus is destroyed.

## Option 1 of 1: Remus is destroyed.

Button text key: `STH_admonition.137.a`

### Effects

- Trigger event [STH_admonition.138](https://www.stnewhorizons.org/ai/events/STH_admonition.138.md) after 7 days
- **Create Ambient Object:**
  - Type: Dust Nebula Orange 03 Object Small
  - Location: Event Target:Romulan Star
- **Create Ambient Object:**
  - Type: Dust Nebula Orange 03 Object Small
  - Location: Event Target:Romulan Star
- **Create Ambient Object:**
  - Type: Dust Nebula Collapsar 01 Object Large
  - Location: Event Target:Romulan Star
- **Create Ambient Object:**
  - Type: Dust Nebula Collapsar 02 Object Small
  - Location: Event Target:Romulan Star
- **Create Ambient Object:**
  - Type: Dust Nebula Blue 01 Object Medium
  - Location: Event Target:Romulan Star

### Triggers events

- [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.138.md) (`STH_admonition.138`)

## Triggered By (1)

Events that fire this event:

- [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) (`STH_admonition.136`) - via option 1 "The end is nigh."

## Triggers (1)

Events this event fires:

- [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.138.md) (`STH_admonition.138`) - from option 1

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`)
- depth 1: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) (`STH_admonition.136`)
- depth 2: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.137.md) (`STH_admonition.137`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
