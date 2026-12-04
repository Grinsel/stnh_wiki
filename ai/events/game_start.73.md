# game_start.73

- **Type:** Event
- **ID:** `game_start.73`
- **Listed in:** [Events > game_start](https://www.stnewhorizons.org/ai/events/groups/game-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=game_start&selectedEvent=game_start.73](https://www.stnewhorizons.org/events.html?namespace=game_start&selectedEvent=game_start.73)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `game_start` (faction: generic, category: misc, 12 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `game_start.txt`

## Trigger Conditions

The event can only fire if:

- Has valid civic: **Obsidian Order** OR Country flag *"romulan_star_empire"* is set OR Country flag *"bajoran_republic"* is set OR Country flag *"ferengi_alliance"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "\[THIS.GetName\] extra councils positions unlocked"*
- **If the following is true:**
  - Has valid civic: **Obsidian Order**
  - **None of the following:**
    - **Has Councilor:**
      - Councilor: Head of the Obsidian Order
- **Then do:**
  - +1 Unlock Council Slots
  - Set Council Position To Council: Head of the Obsidian Order
  - **If the following is true:**
    - **For any owned leader where:**
      - Leader Class: Commander
      - Is Councilor: **no**
      - Is not the ruler
      - Has trait **Obsidian Order Initiate** OR Has trait **Obsidian Order Operative**
  - **Then do:**
    - **Pick a random owned leader:**
      - **Where:**
        - Leader Class: Commander
        - Is Councilor: **no**
        - Is not the ruler
        - Has trait **Obsidian Order Initiate** OR Has trait **Obsidian Order Operative**
      - Set Council Position: Head of the Obsidian Order
  - **Otherwise:**
    - **Create a new leader:**
      - Class: Commander
      - Name:
      - Species: Event Target:CardassianSpecies
      - **Traits:**
        - Trait: Obsidian Order Operative
    - **The newly created leader:**
      - **If the following is true:**
        - Has Base Skill: more than 1
        - +0 Num Traits
      - **Then do:**
        - Gain trait: **Random Common**
    - **The newly created leader:**
      - Set Council Position: Head of the Obsidian Order
- **If the following is true:**
  - Country flag *"romulan_star_empire"* is set
  - **None of the following:**
    - **Has Councilor:**
      - Councilor: Chairman of the Tal Shiar
- **Then do:**
  - +1 Unlock Council Slots
  - Set Council Position To Council: Chairman of the Tal Shiar
  - **If the following is true:**
    - **For any owned leader where:**
      - Leader Class: Commander
      - Is Councilor: **no**
      - Is not the ruler
      - Has trait **Tal Shiar Operative** OR Has trait **Zhat Vash Operative**
  - **Then do:**
    - **Pick a random owned leader:**
      - **Where:**
        - Leader Class: Commander
        - Is Councilor: **no**
        - Is not the ruler
        - Has trait **Tal Shiar Operative** OR Has trait **Zhat Vash Operative**
      - Set Council Position: Chairman of the Tal Shiar
  - **Otherwise:**
    - **Create a new leader:**
      - Class: Commander
      - Name:
      - Species: Event Target:RomulanSpecies
      - **Traits:**
        - Trait: Tal Shiar Operative
    - **The newly created leader:**
      - **If the following is true:**
        - Has Base Skill: more than 1
        - +0 Num Traits
      - **Then do:**
        - Gain trait: **Random Common**
    - **The newly created leader:**
      - Set Council Position: Chairman of the Tal Shiar
- **If the following is true:**
  - Country flag *"bajoran_republic"* is set
  - **None of the following:**
    - **Has Councilor:**
      - Councilor: Kai
- **Then do:**
  - +1 Unlock Council Slots
  - Set Council Position To Council: Kai
  - **If the following is true:**
    - **For any owned leader where:**
      - Leader Class: Official
      - Is Councilor: **no**
      - Is not the ruler
      - Leader flag *"bajoranKai"* is set OR Has trait **Kai**
  - **Then do:**
    - **Pick a random owned leader:**
      - **Where:**
        - Leader Class: Official
        - Is Councilor: **no**
        - Is not the ruler
        - Leader flag *"bajoranKai"* is set OR Has trait **Kai**
      - Set Council Position: Kai
  - **Otherwise:**
    - **Create a new leader:**
      - Class: Official
      - Name:
      - Species: Event Target:BajoranSpecies
      - **Effect:**
        - Make Kai: **yes**
        - Give Bajoran Religion Trait Flag: **yes**
        - Gain trait: **Random Common**
        - Set Council Position: Kai
  - Enforce Bajoran Kai: **yes**
- **If the following is true:**
  - Country flag *"ferengi_alliance"* is set
  - **None of the following:**
    - **Has Councilor:**
      - Councilor: Head of the FCA
- **Then do:**
  - +1 Unlock Council Slots
  - Set Council Position To Council: Head of the FCA
  - **If the following is true:**
    - **For any owned leader where:**
      - Leader Class: Official
      - Is Councilor: **no**
      - Is not the ruler
  - **Then do:**
    - **Pick a random owned leader:**
      - **Where:**
        - Leader Class: Official
        - Is Councilor: **no**
        - Is not the ruler
      - Set Council Position: Head of the FCA
  - **Otherwise:**
    - **Create a new leader:**
      - Class: Official
      - Name:
      - Species: Event Target:FerengiSpecies
      - **Effect:**
        - Gain trait: **Random Common**
        - Set Council Position: Head of the FCA

## Triggered By (1)

Events that fire this event:

- [`sth_start.10014`](https://www.stnewhorizons.org/ai/events/sth_start.10014.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`sth_start.10016`](https://www.stnewhorizons.org/ai/events/sth_start.10016.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_start.10016`](https://www.stnewhorizons.org/ai/events/sth_start.10016.md)
- depth 1: [`sth_start.10014`](https://www.stnewhorizons.org/ai/events/sth_start.10014.md)
- depth 2: [`game_start.72`](https://www.stnewhorizons.org/ai/events/game_start.72.md)
- depth 2: [`game_start.73`](https://www.stnewhorizons.org/ai/events/game_start.73.md) <- **this event**
- depth 2: [`sth_start.12`](https://www.stnewhorizons.org/ai/events/sth_start.12.md)
- depth 2: [`sth_start.8`](https://www.stnewhorizons.org/ai/events/sth_start.8.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
