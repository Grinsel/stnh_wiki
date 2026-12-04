# Nemesis

- **Type:** Event
- **ID:** `STH_nemesis.40`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.40](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.40)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** Nemesis (text key `STH_nemesis.40.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_scimitar1` ([image](https://www.stnewhorizons.org/pictures/scimitar1.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

The First Officer knew that \[nemesis_leader.GetName\] would not want to put their crew at risk to save their life, but also that they would lay down their life for any member of their crew. The chief of security presents an ambitious plan to rescue the \[nemesis_leader.GetName\], but it would be risky and risk their chances of a surprise escape. Alternatively making a surprise bid for freedom and heading towards the nearest system free from the communications blackout set up by the Scimitar would greatly increase the chances of escaping the clutches of Shinzon and his ship.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"nemesis_ship"* is set
  - Remember this as target *"nemesis_ship"*
- **If the following is true:**
  - **Any System:**
    - Star flag *"p_green"* is set OR Star flag *"bassen_rift"* is set
    - Has Access Fleet: Root.Owner
- **Then do:**
  - **Pick a random system:**
    - **Where:**
      - Star flag *"p_green"* is set OR Star flag *"bassen_rift"* is set
      - Has Access Fleet: Root.Owner
    - Remember this as target *"nemesis_battle_system"*
    - Set star flag *"nemesis_battle_system"*
    - **Random Galaxy Planet:**
      - **Where:**
        - Has Carrier Flag: Bassen Rift
      - Set Carrier Flag: Nemesis Battle
      - Remember this as target *"nemesis_battle"*
- **Otherwise:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Is owned by Target "romulan star empire"
    - Set Carrier Flag: Nemesis Battle
    - Remember this as target *"nemesis_battle"*
    - **The star system:**
      - Remember this as target *"nemesis_battle_system"*
      - Set star flag *"nemesis_battle_system"*

## Options (2)

1. Attempt the rescue.
2. Set course for \[nemesis_battle.GetName\].

## Option 1 of 2: Attempt the rescue.

Button text key: `STH_nemesis.40.a`

### Effects

- **Randomly choose one of:**
  - **70:**
    - **Modifier:**
      - `add = 20`
      - **For any owned leader where:**
        - Leader flag *"jeanlucPicard"* is set
    - Trigger event [STH_nemesis.41](https://www.stnewhorizons.org/ai/events/STH_nemesis.41.md) after 2 days
  - **30:**
    - Trigger event [STH_nemesis.42](https://www.stnewhorizons.org/ai/events/STH_nemesis.42.md) after 2 days
- Set country flag *"nemesis_rescue_attempt"*

### Triggers events

- [Nemesis - Leader rescued!](https://www.stnewhorizons.org/ai/events/STH_nemesis.41.md) (`STH_nemesis.41`)
- [Nemesis - Rescue Failed](https://www.stnewhorizons.org/ai/events/STH_nemesis.42.md) (`STH_nemesis.42`)

### Flags set

`nemesis_rescue_attempt`

## Option 2 of 2: Set course for \[nemesis_battle.GetName\].

Button text key: `STH_nemesis.40.b`

### Effects

- **Enable special project:**
  - Name: Escape from darkness
  - Location: Event Target:Nemesis Battle
- Set country flag *"nemesis_flee"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"nemesis_leader"* is set
  - **Kill leader:**
    - Show Notification: **yes**
- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name:
  - +30 Set Age
  - +1 Skill
  - **Traits:**
    - Trait: Leading a diplomatic mission
- **The newly created leader:**
  - Remember this as target *"nemesis_leader_1"*
  - Set leader flag *"nemesis_leader_1"*
  - Set leader flag *"nemesis_leader"*
  - Gain trait: **Leading a diplomatic mission**
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"nemesis_fleet"* is set
  - Assign leader: Target "nemesis leader 1"

### Flags set

`nemesis_flee`, `nemesis_leader`, `nemesis_leader_1`

## Triggered By (1)

Events that fire this event:

- [Nemesis](https://www.stnewhorizons.org/ai/events/STH_nemesis.39.md) (`STH_nemesis.39`) - via option 1 "This is an outrage!"

## Triggers (2)

Events this event fires:

- [Nemesis - Leader rescued!](https://www.stnewhorizons.org/ai/events/STH_nemesis.41.md) (`STH_nemesis.41`) - from option 1
- [Nemesis - Rescue Failed](https://www.stnewhorizons.org/ai/events/STH_nemesis.42.md) (`STH_nemesis.42`) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Waiting in the Raptors Nest](https://www.stnewhorizons.org/ai/events/STH_nemesis.36.md) (`STH_nemesis.36`); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Waiting in the Raptors Nest](https://www.stnewhorizons.org/ai/events/STH_nemesis.36.md) (`STH_nemesis.36`)
- depth 1: [Out of the Shadows](https://www.stnewhorizons.org/ai/events/STH_nemesis.37.md) (`STH_nemesis.37`)
- depth 2: [Nemesis](https://www.stnewhorizons.org/ai/events/STH_nemesis.38.md) (`STH_nemesis.38`)
- depth 3: [Nemesis](https://www.stnewhorizons.org/ai/events/STH_nemesis.39.md) (`STH_nemesis.39`)
- depth 4: [Nemesis](https://www.stnewhorizons.org/ai/events/STH_nemesis.40.md) (`STH_nemesis.40`) <- **this event**
- depth 5: [Nemesis - Leader rescued!](https://www.stnewhorizons.org/ai/events/STH_nemesis.41.md) (`STH_nemesis.41`)
- depth 5: [Nemesis - Rescue Failed](https://www.stnewhorizons.org/ai/events/STH_nemesis.42.md) (`STH_nemesis.42`)

## Flags set by this event

`nemesis_battle_system`, `nemesis_flee`, `nemesis_leader`, `nemesis_leader_1`, `nemesis_rescue_attempt`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
