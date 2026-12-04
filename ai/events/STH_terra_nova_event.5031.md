# Terra Nova

- **Type:** Event
- **ID:** `STH_terra_nova_event.5031`
- **Listed in:** [Events > STH_terra_nova_event](https://www.stnewhorizons.org/ai/events/groups/sth-terra-nova-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terra_nova_event&selectedEvent=STH_terra_nova_event.5031](https://www.stnewhorizons.org/events.html?namespace=STH_terra_nova_event&selectedEvent=STH_terra_nova_event.5031)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_terra_nova_event` (faction: generic, category: anomaly, 21 events)
- **Title:** Terra Nova (text key `STH_terra_nova_event.5031.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_terra_nova_3` ([image](https://www.stnewhorizons.org/pictures/terraNova3.webp))
- **Source file:** `STH_anomaly_terraNova.txt`

## Description

Captain \[Root.GetLeaderName\] orders the \[Root.GetFleetName\] to leave orbit. A probe is placed in orbit to monitor the surface for further developments.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: STH Terra Flag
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
  - **Create a new country:**
    - Name: Nova
    - Authority:
    - **Civics:**
      - Civic: Secret of Fire
      - Civic: The Wheel
    - Species: Event Target:HumanSpecies
    - **Ethos:**
      - Ethic: Xenophobe
      - Ethic: Egalitarian
      - Ethic: Militarist
    - Flag:
    - Type: Primitive
  - **The newly created country:**
    - Set Graphical Culture: Preindustrial 01
    - Set country flag *"bronze_age"*
    - Set Pre Ftl Age: Bronze Age
  - **Create Colony:**
    - Owner: Last Created Country
    - Species: Event Target:HumanSpecies
    - Ethos: Owner
  - **Create Pop Group:**
    - Species: Event Target:HumanSpecies
    - Ethos: Owner
  - Rename to **"Terra Nova"**

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_terra_nova_event.5031.a`

### Effects

- **The fleet:**
  - Set Event Locked: **no**
- **The leader:**
  - +150 Add Experience
- **The owner:**
  - Tiny Fixed Unity Cost: **yes**

## Triggered By (1)

Events that fire this event:

- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.5.md) (`STH_terra_nova_event.5`) - via option 3 "Prepare to leave orbit."

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [The Lost Colony](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.10.md) (`STH_terra_nova_event.10`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Lost Colony](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.10.md) (`STH_terra_nova_event.10`)
- depth 1: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.1.md) (`STH_terra_nova_event.1`)
- depth 2: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.3.md) (`STH_terra_nova_event.3`)
- depth 3: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.5.md) (`STH_terra_nova_event.5`)
- depth 4: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.5031.md) (`STH_terra_nova_event.5031`) <- **this event**

## Flags set by this event

`bronze_age`, `human_species`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
