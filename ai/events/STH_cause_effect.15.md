# Back to the future

- **Type:** Event
- **ID:** `STH_cause_effect.15`
- **Listed in:** [Events > STH_cause_effect](https://www.stnewhorizons.org/ai/events/groups/sth-cause-effect.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cause_effect&selectedEvent=STH_cause_effect.15](https://www.stnewhorizons.org/events.html?namespace=STH_cause_effect&selectedEvent=STH_cause_effect.15)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_cause_effect` (faction: generic, category: anomaly, 23 events)
- **Title:** Back to the future (text key `STH_cause_effect.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_fedshipDestroyed` ([image](https://www.stnewhorizons.org/pictures/fedshipDestroyed.webp))
- **Source file:** `STH_anomaly_causeEffect.txt`

## Description

The bay door opens with gas violently rushing out, successfully pushing the ship out of the path of the other ship and saving it, the Captain's belief in the power of the number three paid off. Power is restored and \[cause_effect_leader.GetName\] asks what happened, it looks like the ship had been stuck in the time loop for over a month. The \[cause_effect_ship.GetName\] is then hailed by the other ship, which explains that they have been stuck in the time loop for almost 100 years and are amazed to learn how much time they have lost. The Captain of the vessel lost in time is prepared to rejoin the fleet and provide a valuable and experienced asset. The data pulled from the ships computers will provide a wealth of research points for our scientists.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **If the following is true:**
    - **Any Galaxy Planet:**
      - Has Carrier Flag: Investigation Target C E
  - **Then do:**
    - **Random Galaxy Planet:**
      - **Where:**
        - Has Carrier Flag: Investigation Target C E
      - Remember this as target *"investigation_target_c_e"*
  - **Otherwise:**
    - **Pick a random owned planet:**
      - **Where:**
        - Is the capital world
      - Remember this as target *"investigation_target_c_e"*

## Options (1)

1. Scrap the ship for the resources.

## Option 1 of 1: Scrap the ship for the resources.

Button text key: `STH_cause_effect.15.a`

### Effects

- **The owner:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:HumanSpecies
    - Name: Morgan Bateson
    - +42 Set Age
    - +2 Skill
    - Gender: Male
    - Randomize Traits: **no**
    - Background Planet: Event Target:EarthPlanet
    - **Traits:**
      - Trait: Logician
      - Trait: Adaptable
    - **Effect:**
      - Change Background Job: Starfleet Commander
      - Set leader flag *"morgan_bateson"*
      - Change Leader Portrait: CharBateson
      - Legend Hero Recruit Message: **yes**
      - Set leader flag *"sthero"*
      - Remember this as target *"bozemanAdmiral"*
  - **Create a new fleet:**
    - Name: Ship Trapped In Time
    - **Effect:**
      - Transfer ownership to: Root -> Owner
      - **Create Ship Design:**
        - Design: Bozeman
      - **Create a new ship:**
        - Name: USS Bozeman NCC-1941
        - Design: Last Created Design
        - Graphical Culture: In Federation
      - Set Location: Event Target:Investigation Target C E
      - Set Fleet Stance: Aggressive
      - Assign leader: Target "bozemanAdmiral"

### Flags set

`morgan_bateson`, `sthero`

## Triggered By (1)

Events that fire this event:

- [The law of three](https://www.stnewhorizons.org/ai/events/STH_cause_effect.14.md) (`STH_cause_effect.14`) - via option 1 "Blow the shuttle bay doors.", option 2 "Blow the shuttle bay doors."

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.4.md) (`STH_cause_effect.4`); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.4.md) (`STH_cause_effect.4`)
- depth 1: [Cause and Effect](https://www.stnewhorizons.org/ai/events/STH_cause_effect.5.md) (`STH_cause_effect.5`)
- depth 2: [Deja Vu](https://www.stnewhorizons.org/ai/events/STH_cause_effect.6.md) (`STH_cause_effect.6`)
- depth 3: [Deja Vu](https://www.stnewhorizons.org/ai/events/STH_cause_effect.7.md) (`STH_cause_effect.7`)
- depth 4: [Deja Vu](https://www.stnewhorizons.org/ai/events/STH_cause_effect.8.md) (`STH_cause_effect.8`)
- depth 5: [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.9.md) (`STH_cause_effect.9`)
- depth 6: [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.10.md) (`STH_cause_effect.10`)
- depth 7: [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.11.md) (`STH_cause_effect.11`)
- depth 8: [Caught in a time loop](https://www.stnewhorizons.org/ai/events/STH_cause_effect.12.md) (`STH_cause_effect.12`)
- depth 9: [The law of three](https://www.stnewhorizons.org/ai/events/STH_cause_effect.14.md) (`STH_cause_effect.14`)
- depth 10: [Back to the future](https://www.stnewhorizons.org/ai/events/STH_cause_effect.15.md) (`STH_cause_effect.15`) <- **this event**

## Flags set by this event

`morgan_bateson`, `sthero`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
