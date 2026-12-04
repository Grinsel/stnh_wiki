# STH_caretaker.156

- **Type:** Event
- **ID:** `STH_caretaker.156`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.156](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.156)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_caretaker_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country flag *"VOY_Equinox_nucleogenic_power"* is set
  - **Not:** Country flag *"VOY_Equinox_nucleogenic_power_end"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new country:**
  - Name: Nucleogenic Aliens
  - Type: Faction
  - Auto Delete: **no**
  - **Ethos:**
    - Ethic: Fanatic Genocidal
  - Flag:
- **The newly created country:**
  - Establish Communications No Message: Root.Owner
  - Set country flag *"Nucleogenic_Aliens"*
  - **Create a new fleet:**
    - **Settings:**
      - Spawn Debris: **no**
      - Is Boss: **yes**
    - Name: Nucleogenic Aliens
    - **Effect:**
      - +900 Set Aggro Range
      - Set Fleet Stance: Aggressive
      - Set Aggro Range Measure From: Self
      - Transfer ownership to: PREV
      - Set fleet flag *"Nucleogenic Aliens"*
      - Remember this as target *"N_alien_attack_fleet"*
      - **Create a new ship:**
        - Name: Nucleogenic Alien
        - Design: Rogue Drone Ship
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name: Nucleogenic Alien
        - Design: Rogue Drone Ship
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name: Nucleogenic Alien
        - Design: Rogue Drone Ship
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name: Nucleogenic Alien
        - Design: Rogue Drone Ship
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name: Nucleogenic Alien
        - Design: Rogue Drone Ship
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name: Nucleogenic Alien
        - Design: Rogue Drone Ship
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name: Nucleogenic Alien
        - Design: Rogue Drone Ship
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name: Nucleogenic Alien
        - Design: Rogue Drone Ship
        - Graphical Culture: Pirate 01
      - **Set Location:**
        - **Target:** event_target:voyager_return_location1
        - +100 Distance
        - +100 Angle
  - **Set Relation Flag:**
    - Who: Root.Owner
    - Flag: Nucleogenic Aliens Enemy

## Triggered By (1)

Events that fire this event:

- [`STH_caretaker.1007`](https://www.stnewhorizons.org/ai/events/STH_caretaker.1007.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_caretaker.1007`](https://www.stnewhorizons.org/ai/events/STH_caretaker.1007.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_caretaker.1007`](https://www.stnewhorizons.org/ai/events/STH_caretaker.1007.md)
- depth 1: [`STH_caretaker.156`](https://www.stnewhorizons.org/ai/events/STH_caretaker.156.md) <- **this event**

## Flags set by this event

`Nucleogenic Aliens`, `Nucleogenic_Aliens`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
