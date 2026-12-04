# Caretaker - The Betrayal

- **Type:** Event
- **ID:** `STH_caretaker.1002`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.1002](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.1002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Caretaker - The Betrayal (text key `STH_caretaker.1002.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_small_space_battle` ([image](https://www.stnewhorizons.org/pictures/small_space_battle.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Within days of great news that the Starship Voyager has returned safely to our territory, alarming reports have come in. A fleet of pirates from a number of species from the Delta Quadrant appear to have used the Caretaker array to send a raiding fleet into the heart of our empire. It is clear they have come to cause as much damage as possible and raid our technology. We cannot let them put our people at risk, nor can we let them take our technology, who knows what impact this will have on the balance of power.

## Description variant 2 of 3

Within days of great news that the Havra has returned safely to our territory, alarming reports have come in. A fleet of pirates from a number of species from the Delta Quadrant appear to have used the Caretaker array to send a raiding fleet into the heart of our empire. It is clear they have come to cause as much damage as possible and raid our technology. We must not let this attack against us go unpunished.

## Description variant 3 of 3

Within days of great news that Gul Evek has safely returned his ship and crew home. Reports have come in that fleet of pirates made up from a number of species from native to the Delta Quadrant appear to have used the Caretaker array to send a raiding fleet into the heart of our territory. It is clear they have come to cause as much damage as possible and raid our technology. The will rue the day they decided to challenge the Cardassian people.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"VOY_ship_destroyed"*
- Set global flag *"VOY_delta_betrayal"*
- Set global flag *"caretaker_event_end"*
- **Random Situation:**
  - **Where:**
    - Is Situation Type: The journey of the lost Voyager
  - Abort Situation: This

## Options (1)

1. We have been betrayed.

## Option 1 of 1: We have been betrayed.

Button text key: `STH_caretaker.1002.a`

### Effects

- **Create a new country:**
  - Name: Delta Quadrant Rebels
  - Type: Faction
  - Auto Delete: **no**
  - **Ethos:**
    - Ethic: Genocidal
  - Flag:
- **The newly created country:**
  - Establish Communications No Message: Root.Owner
  - Set country flag *"caretaker_delta_target_country"*
  - **Create a new fleet:**
    - **Settings:**
      - Spawn Debris: **yes**
      - Is Boss: **yes**
    - Name: Raiders From The Delta Quadrant
    - **Effect:**
      - +1000 Set Aggro Range
      - Set Fleet Stance: Aggressive
      - Set Aggro Range Measure From: Self
      - Transfer ownership to: PREV
      - Set fleet flag *"delta_attack_fleet"*
      - Remember this as target *"delta_attack_fleet"*
      - **Create a new ship:**
        - Name:
        - Design: NAME Reaver
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name:
        - Design: NAME Brigand
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name:
        - Design: Sect Patrol Frigate
        - Graphical Culture: Kazon 01
      - **Create a new ship:**
        - Name:
        - Design: Sect Patrol Frigate
        - Graphical Culture: Kazon 01
      - **Create a new ship:**
        - Name:
        - Design: Sect Patrol Frigate
        - Graphical Culture: Kazon 01
      - **Create a new ship:**
        - Name:
        - Design: Sect Patrol Frigate
        - Graphical Culture: Trabe 01
      - **Create a new ship:**
        - Name:
        - Design: Sect Patrol Frigate
        - Graphical Culture: Trabe 01
      - **Create a new ship:**
        - Name:
        - Design: Sect Patrol Frigate
        - Graphical Culture: Kazon 01
      - **Create a new ship:**
        - Name:
        - Design: Sect Patrol Frigate
        - Graphical Culture: Trabe 01
      - **Create a new ship:**
        - Name:
        - Design: Sect Patrol Frigate
        - Graphical Culture: Trabe 01
      - **Set Location:**
        - **Target:** Root.capital_scope
        - +300 Distance
        - +100 Angle
  - **Set Relation Flag:**
    - Who: Root.Owner
    - Flag: Delta Quadrant Invasion

### Flags set

`caretaker_delta_target_country`, `delta_attack_fleet`

## Triggered By (4)

Events that fire this event:

- [`STH_caretaker.23`](https://www.stnewhorizons.org/ai/events/STH_caretaker.23.md) - via its own effects (not a specific option)
- [`STH_caretaker.24`](https://www.stnewhorizons.org/ai/events/STH_caretaker.24.md) - via its own effects (not a specific option)
- [`STH_caretaker.25`](https://www.stnewhorizons.org/ai/events/STH_caretaker.25.md) - via its own effects (not a specific option)
- [`STH_caretaker.26`](https://www.stnewhorizons.org/ai/events/STH_caretaker.26.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [Aunt Adah's Farm](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) (`STH_caretaker.11`)
- depth 3: [An intervention](https://www.stnewhorizons.org/ai/events/STH_caretaker.13.md) (`STH_caretaker.13`)
- depth 4: [A debt that can never be repaid](https://www.stnewhorizons.org/ai/events/STH_caretaker.14.md) (`STH_caretaker.14`)
- depth 5: [`STH_caretaker.15`](https://www.stnewhorizons.org/ai/events/STH_caretaker.15.md)
- depth 6: [Incoming Transmission from \[delta_quadrant_hostile_1.GetSpeciesName\].](https://www.stnewhorizons.org/ai/events/STH_caretaker.16.md) (`STH_caretaker.16`)
- depth 7: [`STH_caretaker.23`](https://www.stnewhorizons.org/ai/events/STH_caretaker.23.md)
- depth 8: [Caretaker - The Betrayal](https://www.stnewhorizons.org/ai/events/STH_caretaker.1002.md) (`STH_caretaker.1002`) <- **this event**

## Flags set by this event

`caretaker_delta_target_country`, `caretaker_event_end`, `delta_attack_fleet`, `VOY_delta_betrayal`, `VOY_ship_destroyed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
