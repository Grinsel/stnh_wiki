# Romulan star goes Supernova

- **Type:** Event
- **ID:** `STH_admonition.138`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.138](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.138)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Romulan star goes Supernova (text key `STH_admonition.138.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulan_sun` ([image](https://www.stnewhorizons.org/pictures/romulan_sun.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

The heart of the Romulan Star Empire since the first individuals left Vulcan, the planet Romulus has long stood as a symbol of the power and unbending will of the Romulan people. A planet and tradition that had survived generations ended in fire, ash and brimstone and the shockwave hit the planet destroying everything in its path.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Planet Romulus
  - **The star system:**
    - **Every Fleet In System:**
      - **Randomly choose one of:**
        - **50:**
          - Destroy Fleet: THIS
        - **50:**
          - **Every Owned Ship:**
            - +80 Reduce Hp Percent

## Options (1)

1. The end of Romulus.

## Option 1 of 1: The end of Romulus.

Button text key: `STH_admonition.138.a`

### Effects

- Trigger event [STH_admonition.139](https://www.stnewhorizons.org/ai/events/STH_admonition.139.md) after 2 days
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Romulus
  - Destroy Colony: **yes**
  - Change Pc: Broken Planet

### Triggers events

- [The Romulan System Destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.139.md) (`STH_admonition.139`)

## Triggered By (1)

Events that fire this event:

- [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.137.md) (`STH_admonition.137`) - via option 1 "Remus is destroyed."

## Triggers (1)

Events this event fires:

- [The Romulan System Destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.139.md) (`STH_admonition.139`) - from option 1

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`)
- depth 1: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) (`STH_admonition.136`)
- depth 2: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.137.md) (`STH_admonition.137`)
- depth 3: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.138.md) (`STH_admonition.138`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
