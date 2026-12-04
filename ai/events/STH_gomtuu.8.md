# Tin Man found safe

- **Type:** Event
- **ID:** `STH_gomtuu.8`
- **Listed in:** [Events > STH_gomtuu](https://www.stnewhorizons.org/ai/events/groups/sth-gomtuu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.8](https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.8)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gomtuu` (faction: generic, category: misc, 34 events)
- **Title:** Tin Man found safe (text key `STH_gomtuu.8.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:gomtuuLocation`
- **Picture:** `sth_GFX_evt_gomtuu` ([image](https://www.stnewhorizons.org/pictures/gomtuu.webp))
- **Source file:** `STH_gomtuu_events.txt`

## Description

We have managed to track down the creature, which appears to be a living ship. The entity seems none the worse for its ordeal at the hands of the pirates.

The creature moves closer and suddenly the commanding officer can feel the creature reaching out telepathically.

We can either respond and talk to the creature or use this opportunity to attack.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_gomtuu_recovered"*
- Create Gomtuu Country: **yes**
- **The newly created country:**
  - Set country flag *"gomtuu_country"*
  - **For every country:**
    - Establish Communications No Message: Prev
- **Target "gomtuu country":**
  - **Create a new fleet:**
    - **Settings:**
      - Spawn Debris: **no**
      - Is Boss: **yes**
    - Name: Gomtuu - The Tin Man
    - **Effect:**
      - Transfer ownership to: Target "gomtuu country"
      - **Create a new ship:**
        - Name: Gomtuu
        - Design: Gomtuu
      - Set Location: Event Target:Gomtuu Final Location
  - **The newly created fleet:**
    - Set fleet flag *"gomtuu_fleet"*
    - Set Fleet Stance: Passive
    - Remember this globally as target *"gomtuu_fleet"*

## Options (3)

1. We should talk.
2. Now is our chance, attack!
3. We cannot let filth like this live.

## Option 1 of 3: We should talk.

Button text key: `STH_gomtuu.8.a`

### Effects

- Trigger event [STH_gomtuu.10](https://www.stnewhorizons.org/ai/events/STH_gomtuu.10.md) after 4 days

### Triggers events

- [Communication from Gomtuu](https://www.stnewhorizons.org/ai/events/STH_gomtuu.10.md) (`STH_gomtuu.10`)

## Option 2 of 3: Now is our chance, attack!

Button text key: `STH_gomtuu.8.b`

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 500

### Effects

- Medium Fixed Influence Cost: **yes**
- Trigger event [STH_gomtuu.19](https://www.stnewhorizons.org/ai/events/STH_gomtuu.19.md) after 4 days
- **The owner:**
  - Large Fixed Unity Cost: **yes**

### Triggers events

- [Gomtuu seeks revenge](https://www.stnewhorizons.org/ai/events/STH_gomtuu.19.md) (`STH_gomtuu.19`)

## Option 3 of 3: We cannot let filth like this live.

Button text key: `STH_gomtuu.8.c`

### Shows if

The option is only shown if:

- Is Xenophobe

### Effects

- **Target "gomtuu fleet":**
  - +25 Reduce Hp Percent
- Trigger event [STH_gomtuu.19](https://www.stnewhorizons.org/ai/events/STH_gomtuu.19.md) after 4 days
- **The owner:**
  - Large Fixed Unity Cost: **yes**

### Triggers events

- [Gomtuu seeks revenge](https://www.stnewhorizons.org/ai/events/STH_gomtuu.19.md) (`STH_gomtuu.19`)

## Triggered By (1)

Events that fire this event:

- [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Communication from Gomtuu](https://www.stnewhorizons.org/ai/events/STH_gomtuu.10.md) (`STH_gomtuu.10`) - from option 1
- [Gomtuu seeks revenge](https://www.stnewhorizons.org/ai/events/STH_gomtuu.19.md) (`STH_gomtuu.19`) - from option 2, option 3

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md)
- depth 1: [Tin Man found safe](https://www.stnewhorizons.org/ai/events/STH_gomtuu.8.md) (`STH_gomtuu.8`) <- **this event**

## Flags set by this event

`gomtuu_country`, `gomtuu_fleet`, `sth_gomtuu_recovered`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
