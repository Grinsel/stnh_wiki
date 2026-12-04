# \[badlands_ship_destroyed.GetName\] lost in the Badlands

- **Type:** Event
- **ID:** `STH_hazards.5`
- **Listed in:** [Events > STH_hazards](https://www.stnewhorizons.org/ai/events/groups/sth-hazards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hazards&selectedEvent=STH_hazards.5](https://www.stnewhorizons.org/events.html?namespace=STH_hazards&selectedEvent=STH_hazards.5)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_hazards` (faction: generic, category: misc, 8 events)
- **Title:** \[badlands_ship_destroyed.GetName\] lost in the Badlands (text key `STH_hazards.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_hazard_events.txt`

## Description

Many ships have been lost whilst attempting to travel within the region of space known as the Badlands and we have lost all contact with the \[badlands_ship_destroyed.GetName\], long range scans have picked up signs of debris along the last known coordinates of the ship. We must sadly assume the vessel was destroyed and hope that some of the crew were able to make it to safety.

## Trigger Conditions

The event can only fire if:

- The star system exists
- **The fleet:**
  - **The star system:**
    - Star flag *"badlands"* is set
- **None of these:**
  - **The owner:**
    - Country flag *"maquisRebels"* is set
    - Country flag *"bajor_occupation_country"* is set
    - Country flag *"bajoran_republic"* is set
  - **The fleet:**
    - The leader exists
    - **The leader:**
      - Has Total Skill: at most 5

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"badlands_ship_destroyed"*

## Options (1)

1. A tragic event.

## Option 1 of 1: A tragic event.

Button text key: `STH_hazards.5.a`

### Effects

- **If the following is true:**
  - The leader exists
- **Then do:**
  - **Randomly choose one of:**
    - **10:**
      - **Modifier:**
        - `factor = 5`
        - The leader exists
        - **The leader:**
          - **Any one of:**
            - Has Total Skill: at least 3
            - Is Hero: **yes**
      - **The leader:**
        - Unassign leader
        - **Set Timed Leader Flag:**
          - Flag: Badlands Ship Leader
          - `days = 3`
      - **The owner:**
        - Trigger event [STH_hazards.6](https://www.stnewhorizons.org/ai/events/STH_hazards.6.md) after 1 days
      - Destroy Ship: THIS
    - **10:**
      - **Modifier:**
        - `factor = 5`
        - The leader exists
        - **The leader:**
          - Has Total Skill: at most 1
      - Destroy Ship: THIS
- **Otherwise:**
  - Destroy Ship: THIS

### Triggers events

- [Crew Recovered](https://www.stnewhorizons.org/ai/events/STH_hazards.6.md) (`STH_hazards.6`)

### Flags set

`badlands_ship_leader`

## Triggered By (2)

Events that fire this event:

- [`STH_hazards.1`](https://www.stnewhorizons.org/ai/events/STH_hazards.1.md) - via its own effects (not a specific option)
- [`STH_hazards.2`](https://www.stnewhorizons.org/ai/events/STH_hazards.2.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Crew Recovered](https://www.stnewhorizons.org/ai/events/STH_hazards.6.md) (`STH_hazards.6`) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_hazards.1`](https://www.stnewhorizons.org/ai/events/STH_hazards.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hazards.1`](https://www.stnewhorizons.org/ai/events/STH_hazards.1.md)
- depth 1: [`STH_hazards.2`](https://www.stnewhorizons.org/ai/events/STH_hazards.2.md)
- depth 1: [\[badlands_ship_damaged_minor.GetName\] damaged in Hostile Region](https://www.stnewhorizons.org/ai/events/STH_hazards.3.md) (`STH_hazards.3`)
- depth 1: [\[badlands_ship_damaged_major.GetName\] suffers serious damage in the Badlands](https://www.stnewhorizons.org/ai/events/STH_hazards.4.md) (`STH_hazards.4`)
- depth 1: [\[badlands_ship_destroyed.GetName\] lost in the Badlands](https://www.stnewhorizons.org/ai/events/STH_hazards.5.md) (`STH_hazards.5`) <- **this event**
- depth 1: [Ship Lost in the Badlands](https://www.stnewhorizons.org/ai/events/STH_hazards.7.md) (`STH_hazards.7`)
- depth 2: [Crew Recovered](https://www.stnewhorizons.org/ai/events/STH_hazards.6.md) (`STH_hazards.6`)

## Flags set by this event

`badlands_ship_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
