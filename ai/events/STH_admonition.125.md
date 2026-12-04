# Children of \[romulan_nova_rescue_planet.GetName\]

- **Type:** Event
- **ID:** `STH_admonition.125`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.125](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.125)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Children of \[romulan_nova_rescue_planet.GetName\] (text key `STH_admonition.125.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_marsAttack2` ([image](https://www.stnewhorizons.org/pictures/marsAttack2.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

The rogue synths continue to destroy civilian and military installation with ruthless precision, efficiency and dedication that only a machine could produce. The synths have begun bombarding the surface, igniting flammable vapors in the stratosphere and causing massive damage to the planet's infrastructure.

A number of ships docked at the shipyards have also been compromised.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"admonition_scientist"* is set
- **Then do:**
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Romulan Nova Rescue Planet
    - **Randomly choose one of:**
      - **33:**
        - +20 Add Planet Devastation
      - **33:**
        - +40 Add Planet Devastation
      - **33:**
        - +10 Add Planet Devastation
    - **Random Owned Pop Group:**
      - Kill Single Pop: **yes**
    - **Random Owned Pop Group:**
      - Kill Single Pop: **yes**
    - **Random Owned Pop Group:**
      - Kill Single Pop: **yes**
- **If the following is true:**
  - **Not:** Country flag *"admonition_scientist"* is set
- **Then do:**
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Romulan Nova Rescue Planet
    - **Randomly choose one of:**
      - **33:**
        - +30 Add Planet Devastation
      - **33:**
        - +40 Add Planet Devastation
      - **33:**
        - +50 Add Planet Devastation
    - **Randomly choose one of:**
      - **50:**
        - **Random Owned Pop Group:**
          - Kill Single Pop: **yes**
        - **Random Owned Pop Group:**
          - Kill Single Pop: **yes**
        - **Random Owned Pop Group:**
          - Kill Single Pop: **yes**
        - **Random Owned Pop Group:**
          - Kill Single Pop: **yes**
      - **50:**
        - **Random Owned Pop Group:**
          - Kill Single Pop: **yes**
        - **Random Owned Pop Group:**
          - Kill Single Pop: **yes**
        - **Random Owned Pop Group:**
          - Kill Single Pop: **yes**
        - **Random Owned Pop Group:**
          - Kill Single Pop: **yes**
        - **Random Owned Pop Group:**
          - Kill Single Pop: **yes**
        - **Random Owned Pop Group:**
          - Kill Single Pop: **yes**

## Options (1)

1. What is happening?

## Option 1 of 1: What is happening?

Button text key: `STH_admonition.124.a`

### Effects

- Trigger event [STH_admonition.126](https://www.stnewhorizons.org/ai/events/STH_admonition.126.md) after 2 days

### Triggers events

- [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.126.md) (`STH_admonition.126`)

## Triggered By (1)

Events that fire this event:

- [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.124.md) (`STH_admonition.124`) - via option 1 "What is happening?"

## Triggers (1)

Events this event fires:

- [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.126.md) (`STH_admonition.126`) - from option 1

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`)
- depth 1: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) (`STH_admonition.136`)
- depth 2: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.122.md) (`STH_admonition.122`)
- depth 3: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.124.md) (`STH_admonition.124`)
- depth 4: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.125.md) (`STH_admonition.125`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
