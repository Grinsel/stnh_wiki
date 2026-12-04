# Sirena under attack

- **Type:** Event
- **ID:** `STH_synthetics.22`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.22](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.22)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** Sirena under attack (text key `STH_synthetics.22.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanTOSEra` ([image](https://www.stnewhorizons.org/pictures/romulanTOSEra.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description

The mission on the planet's surface has not gone unnoticed. The crew of La Sirena have picked up the inbound signal of a small fleet of warbirds which appears to be operating under the command of an organisation called the Zhat Vash. The ships appear to be on an intercept course for our own ship and seem intent on destroying the ship and ending the mission. We must repel the attack at all costs.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"fenris_zhatvash_agents_arrived"*
- **Create a new country:**
  - Name: Zhat Vash Agents
  - Ship Prefix: IRW
  - Type: Enclave
  - Auto Delete: **no**
  - Species: Event Target:RomulanSpecies
  - **Flag:**
    - **Icon:**
      - Category: Trek
      - File: Romulan1.Dds
    - **Background:**
      - Category: Backgrounds
      - File: Circle.Dds
    - **Colors:**
      - green
      - black
      - null
      - null
  - **Ethos:**
    - Ethic: Militarist
  - **Effect:**
    - Set country flag *"sth_event_country"*
- **The newly created country:**
  - Set country flag *"fenris_zhatvash_agents"*
  - Remember this as target *"fenris_zhatvash_agents"*
  - **Set Faction Hostility:**
    - Become hostile towards yes
- **Create a new fleet:**
  - Name: Zhat Vash Fleet
  - **Settings:**
    - Can Upgrade: **no**
    - Can Disband: **no**
    - Can Change Composition: **no**
    - Can Change Leader: **no**
    - Uses Naval Capacity: **no**
- **The newly created fleet:**
  - Transfer ownership to: Target "fenris zhatvash agents"
  - **Create a new ship:**
    - Name:
    - Design: Valdore-Class Special Mission
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar T'Dair
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar T'Dair
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar T'Liss
    - Prefix: **yes**
  - **Set Location:**
    - **Target:** event_target:freecloud_loc
    - +100 Distance
    - Angle:
  - **The owner:**
    - **Create a new leader:**
      - Class: Commander
      - Species: Event Target:RomulanSpecies
      - Name: Kar Kantar
      - Gender: Female
      - +3 Skill
      - **Traits:**
        - Trait: Zhat Vash Operative
  - Assign leader: last_created_leader

## Options (1)

1. Red Alert!

## Option 1 of 1: Red Alert!

Button text key: `STH_synthetics.22.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - **Modifier:**
        - `factor = 0`
        - **Not:** Country flag *"caretaker_ship_returned"* is set
      - **Modifier:**
        - `factor = 0`
        - Country flag *"seven_of_nine_recruited"* is set
      - **Modifier:**
        - `factor = 0`
        - **For any owned leader where:**
          - Leader flag *"sevenofnine"* is set
      - **Modifier:**
        - `factor = 0`
        - Country flag *"seven_of_nine_dead"* is set
      - **Modifier:**
        - `factor = 1.5`
        - Country flag *"seven_of_nine_alive"* is set
      - **Modifier:**
        - `factor = 10`
        - Global flag *"STH_canon_mode_on"* is set
      - Trigger event [STH_synthetics.23](https://www.stnewhorizons.org/ai/events/STH_synthetics.23.md) after 1 days
    - **50:**
      - Trigger event [STH_synthetics.24](https://www.stnewhorizons.org/ai/events/STH_synthetics.24.md) after 1 days

### Triggers events

- [Sirena under attack](https://www.stnewhorizons.org/ai/events/STH_synthetics.23.md) (`STH_synthetics.23`)
- [Sirena under attack](https://www.stnewhorizons.org/ai/events/STH_synthetics.24.md) (`STH_synthetics.24`)

## Triggered By (2)

Events that fire this event:

- [\[admonition_scientist_exile_2.GetName\] recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.20.md) (`STH_synthetics.20`) - via option 1 "Good Luck."
- [\[admonition_scientist_exile_2.GetName\] dies](https://www.stnewhorizons.org/ai/events/STH_synthetics.21.md) (`STH_synthetics.21`) - via option 1 "Good Luck."

## Triggers (2)

Events this event fires:

- [Sirena under attack](https://www.stnewhorizons.org/ai/events/STH_synthetics.23.md) (`STH_synthetics.23`) - from option 1
- [Sirena under attack](https://www.stnewhorizons.org/ai/events/STH_synthetics.24.md) (`STH_synthetics.24`) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [\[admonition_scientist_exile_2.GetName\] recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.20.md) (`STH_synthetics.20`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [\[admonition_scientist_exile_2.GetName\] recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.20.md) (`STH_synthetics.20`)
- depth 1: [Sirena under attack](https://www.stnewhorizons.org/ai/events/STH_synthetics.22.md) (`STH_synthetics.22`) <- **this event**
- depth 2: [Sirena under attack](https://www.stnewhorizons.org/ai/events/STH_synthetics.23.md) (`STH_synthetics.23`)
- depth 2: [Sirena under attack](https://www.stnewhorizons.org/ai/events/STH_synthetics.24.md) (`STH_synthetics.24`)
- depth 2: [\[admonition_scientist_exile_2.GetName\] dies](https://www.stnewhorizons.org/ai/events/STH_synthetics.21.md) (`STH_synthetics.21`)

## Flags set by this event

`fenris_zhatvash_agents`, `fenris_zhatvash_agents_arrived`, `sth_event_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
