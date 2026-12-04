# Gomtuu Returns

- **Type:** Event
- **ID:** `STH_gomtuu.25`
- **Listed in:** [Events > STH_gomtuu](https://www.stnewhorizons.org/ai/events/groups/sth-gomtuu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.25](https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.25)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gomtuu` (faction: generic, category: misc, 34 events)
- **Title:** Gomtuu Returns (text key `STH_gomtuu.25.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_gomtuu` ([image](https://www.stnewhorizons.org/pictures/gomtuu.webp))
- **Source file:** `STH_gomtuu_events.txt`

## Description

We have picked up a signal that appears to match the Gomtuu we encountered last year. It is impossible to know if it is the same creature or another member of the species, but it is acting hostile. It is clearly not happy that it was attacked whilst in our space, and is on an attack approach.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Create Gomtuu Country: **yes**
- **The newly created country:**
  - Set country flag *"gomtuu_country"*
  - **For every country:**
    - Establish Communications No Message: Prev
  - **Set Faction Hostility:**
    - Become hostile towards yes
- **Target "gomtuu country":**
  - **Create a new fleet:**
    - **Settings:**
      - Spawn Debris: **yes**
      - Is Boss: **yes**
    - Name: Vengeful Gomtuu
    - **Effect:**
      - Transfer ownership to: Target "gomtuu country"
      - **Create a new ship:**
        - Name: Gomtuu
        - Design: Gomtuu
      - Set Location: Event Target:GomtuuPlanet
  - **The newly created fleet:**
    - Set fleet flag *"gomtuu_fleet"*
    - Set Fleet Stance: Aggressive
    - Remember this globally as target *"gomtuu_fleet"*
    - Trigger event [STH_gomtuu.101](https://www.stnewhorizons.org/ai/events/STH_gomtuu.101.md) after 3 days

## Options (1)

1. Our actions have returned to haunt us.

## Option 1 of 1: Our actions have returned to haunt us.

Button text key: `STH_gomtuu.25.a`

## Triggered By (2)

Events that fire this event:

- [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_gomtuu.12.md) (`STH_gomtuu.12`) - via option 2 "We concede, take Gomtuu."
- [`STH_gomtuu.29`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.29.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_gomtuu.101`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.101.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md)
- depth 1: [Tin Man found safe](https://www.stnewhorizons.org/ai/events/STH_gomtuu.8.md) (`STH_gomtuu.8`)
- depth 2: [Gomtuu seeks revenge](https://www.stnewhorizons.org/ai/events/STH_gomtuu.19.md) (`STH_gomtuu.19`)
- depth 3: [`STH_gomtuu.29`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.29.md)
- depth 4: [Gomtuu Returns](https://www.stnewhorizons.org/ai/events/STH_gomtuu.25.md) (`STH_gomtuu.25`) <- **this event**

## Flags set by this event

`gomtuu_country`, `gomtuu_fleet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
