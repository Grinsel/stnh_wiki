# Terra Nova

- **Type:** Event
- **ID:** `STH_terra_nova_event.5021`
- **Listed in:** [Events > STH_terra_nova_event](https://www.stnewhorizons.org/ai/events/groups/sth-terra-nova-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terra_nova_event&selectedEvent=STH_terra_nova_event.5021](https://www.stnewhorizons.org/events.html?namespace=STH_terra_nova_event&selectedEvent=STH_terra_nova_event.5021)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_terra_nova_event` (faction: generic, category: anomaly, 21 events)
- **Title:** Terra Nova (text key `STH_terra_nova_event.5021.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_terra_nova_3` ([image](https://www.stnewhorizons.org/pictures/terraNova3.webp))
- **Source file:** `STH_anomaly_terraNova.txt`

## Description

After an intense negotiation period and promises of aid, the Novans agree to move back to the surface and re-settle the colony. The cause of their initial retreat to the caves, a wave of deaths due to local radiation hazards, is identified and treated using technology from the \[Root.GetFleetName\] developed years after the colony was established. The \[Root.GetFleetName\] sends a communication to \[Root.Owner.Capital.GetName\] explaining the situation and requests assistance. With the aid from the rest of the crew of the \[Root.GetFleetName\], they are able to help build a new colony on Terra Nova.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Remember this as target *"shipOwner"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: STH Terra Flag
  - Remember this as target *"terraNova"*
  - **If the following is true:**
    - **Not:** Target "humanSpecies" exists
  - **Then do:**
    - **Create a new species:**
      - Name: Human
      - Class: Humanoid
      - Portrait: Human
      - Homeworld: THIS
      - **Traits:**
        - Trait: Charismatic
        - Trait: Natural Sociologists
        - Ideal Planet Class: Class M-O (Temperate)
    - **Last Created Species:**
      - Remember this globally as target *"humanSpecies"*
      - Set species flag *"human_species"*
  - **Create Colony:**
    - Owner: Root.Owner
    - Species: Event Target:HumanSpecies
  - **Create Pop Group:**
    - Species: Event Target:HumanSpecies
  - Rename to **"Terra Nova"**

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_terra_nova_event.5021.a`

### Effects

- **The fleet:**
  - Set Event Locked: **no**
- **The leader:**
  - +350 Add Experience
- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Unity
    - `value = 12`
    - `min = 150`
    - `max = 1000`

## Triggered By (1)

Events that fire this event:

- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.502.md) (`STH_terra_nova_event.502`) - via option 1 "Excellent."

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [The Lost Colony](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.10.md) (`STH_terra_nova_event.10`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Lost Colony](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.10.md) (`STH_terra_nova_event.10`)
- depth 1: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.1.md) (`STH_terra_nova_event.1`)
- depth 2: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.3.md) (`STH_terra_nova_event.3`)
- depth 3: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.5.md) (`STH_terra_nova_event.5`)
- depth 4: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.502.md) (`STH_terra_nova_event.502`)
- depth 5: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.5021.md) (`STH_terra_nova_event.5021`) <- **this event**

## Flags set by this event

`human_species`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
