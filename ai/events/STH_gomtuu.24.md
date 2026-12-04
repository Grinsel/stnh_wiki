# Gomtuu under attack from Pirates

- **Type:** Event
- **ID:** `STH_gomtuu.24`
- **Listed in:** [Events > STH_gomtuu](https://www.stnewhorizons.org/ai/events/groups/sth-gomtuu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.24](https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.24)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gomtuu` (faction: generic, category: misc, 34 events)
- **Title:** Gomtuu under attack from Pirates (text key `STH_gomtuu.24.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_gomtuu` ([image](https://www.stnewhorizons.org/pictures/gomtuu.webp))
- **Source file:** `STH_gomtuu_events.txt`

## Description

The crew watch on as the pirates open fire against the old creature, the hull appears to withstand the onslaught, but the ancient ship appears unable or unwilling to defend itself.

As the once pristine hull darkens under the attack, this is hard to watch. We should leave the creature to its fate. Who knows how the encounter will impact each side of the battle?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"gomtuu_pirate_bad"*
- **Target "Gomtuu nau pirates2":**
  - **Create a new fleet:**
    - **Settings:**
      - Spawn Debris: **yes**
      - Is Boss: **yes**
    - Name: NAME Pirates
    - **Effect:**
      - +100 Set Aggro Range
      - Set Fleet Stance: Passive
      - Set Aggro Range Measure From: Self
      - Transfer ownership to: PREV
      - Set fleet flag *"gomtuu_pirate_attack_fleet"*
      - Remember this as target *"gomtuu_pirate_attack_fleet"*
      - Remember this globally as target *"gomtuu_pirate_attack_fleet"*
      - **Create a new ship:**
        - Name:
        - Design: NAME Reaver
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name:
        - Design: NAME Reaver
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name:
        - Design: NAME Reaver
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name:
        - Design: NAME Reaver
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name:
        - Design: NAME Reaver
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name:
        - Design: NAME Reaver
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name:
        - Design: NAME Reaver
        - Graphical Culture: Pirate 01
      - **Create a new ship:**
        - Name:
        - Design: NAME Reaver
        - Graphical Culture: Pirate 01
      - **Set Location:**
        - **Target:** event_target:gomtuu_final_location
        - +10 Distance
        - +1 Angle
      - **Auto Follow Fleet:**
        - **Target:** event_target:gomtuu_fleet
        - Attack Fleet: **yes**
      - **The owner:**
        - **Create a new leader:**
          - Class: Commander
          - Species: Event Target:Nausicaan Tribes
          - Name: Theshom
          - +4 Skill
      - Assign leader: last_created_leader
- **The newly created leader:**
  - Set leader flag *"gomtuu_pirate_leader_trigger"*

## Options (1)

1. Leave them to it.

## Option 1 of 1: Leave them to it.

Button text key: `STH_gomtuu.24.a`

### Effects

- Set country flag *"sth_gomtuu_betrayed_2"*

### Flags set

`sth_gomtuu_betrayed_2`

## Triggered By (1)

Events that fire this event:

- [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_gomtuu.12.md) (`STH_gomtuu.12`) - via option 2 "We concede, take Gomtuu."

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md)
- depth 1: [Tin Man found safe](https://www.stnewhorizons.org/ai/events/STH_gomtuu.8.md) (`STH_gomtuu.8`)
- depth 2: [Communication from Gomtuu](https://www.stnewhorizons.org/ai/events/STH_gomtuu.10.md) (`STH_gomtuu.10`)
- depth 3: [Pirates spotted](https://www.stnewhorizons.org/ai/events/STH_gomtuu.11.md) (`STH_gomtuu.11`)
- depth 4: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_gomtuu.12.md) (`STH_gomtuu.12`)
- depth 5: [Gomtuu under attack from Pirates](https://www.stnewhorizons.org/ai/events/STH_gomtuu.24.md) (`STH_gomtuu.24`) <- **this event**

## Flags set by this event

`gomtuu_pirate_attack_fleet`, `gomtuu_pirate_bad`, `gomtuu_pirate_leader_trigger`, `sth_gomtuu_betrayed_2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
