# Terra Nova

- **Type:** Event
- **ID:** `STH_terra_nova_event.4001`
- **Listed in:** [Events > STH_terra_nova_event](https://www.stnewhorizons.org/ai/events/groups/sth-terra-nova-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terra_nova_event&selectedEvent=STH_terra_nova_event.4001](https://www.stnewhorizons.org/events.html?namespace=STH_terra_nova_event&selectedEvent=STH_terra_nova_event.4001)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_terra_nova_event` (faction: generic, category: anomaly, 21 events)
- **Title:** Terra Nova (text key `STH_terra_nova_event.4001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_terra_nova_2` ([image](https://www.stnewhorizons.org/pictures/terraNova2.webp))
- **Source file:** `STH_anomaly_terraNova.txt`

## Description

The Captain and the Medical Officer head to the surface to help the injured officer. Locating the entrance to the cavern complex, they navigate to a room with humanoids and successfully convince them of their peaceful intentions.

Having been brought to the injured crewman, the Medical Officer is able to effect treatment.

After hours of negotiation, Captain \[Root.GetLeaderName\] is able to convince the Novans - as they call themselves - to trust the crew of the \[Root.GetFleetName\]. Working together, both sides are able to help build a new colony on Terra Nova. The cause of their initial retreat to the caves, a wave of deaths due to local radiation hazards, is identified and treated, using technology from the \[Root.GetFleetName\] developed years after the colony was established.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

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

Button text key: `STH_terra_nova_event.4001.a`

### Effects

- **The fleet:**
  - Set Event Locked: **no**
- **The owner:**
  - **The leader:**
    - +500 Add Experience
  - **Gain monthly resources (scaled):**
    - Resource: Unity
    - `value = 12`
    - `min = 150`
    - `max = 1000`

## Triggered By (1)

Events that fire this event:

- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.401.md) (`STH_terra_nova_event.401`) - via option 1 "Attempt to negotiate."

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [The Lost Colony](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.10.md) (`STH_terra_nova_event.10`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Lost Colony](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.10.md) (`STH_terra_nova_event.10`)
- depth 1: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.1.md) (`STH_terra_nova_event.1`)
- depth 2: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.3.md) (`STH_terra_nova_event.3`)
- depth 3: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.4.md) (`STH_terra_nova_event.4`)
- depth 4: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.401.md) (`STH_terra_nova_event.401`)
- depth 5: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.4001.md) (`STH_terra_nova_event.4001`) <- **this event**

## Flags set by this event

`human_species`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
