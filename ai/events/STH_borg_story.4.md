# Imperfect Thinking

- **Type:** Event
- **ID:** `STH_borg_story.4`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.4](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Imperfect Thinking (text key `STH_borg_story.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgUnicomplex1` ([image](https://www.stnewhorizons.org/pictures/borgUnicomplex1.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

The Collective has been fractured! Efforts to repair secondary nodes at risk of catastrophic ethos/identity fragmentation have not proceeded fast enough.

Several millicycles ago, links on \[borgRebelCountry.Capital.GetName\] were disestablished, and a new collective consciousness emerged: the \[borgRebelCountry.GetName\]. A large number of locations and vessels have been overrun by this new threat.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The capital planet:**
  - **The star system:**
    - Remember this as target *"homeSystem"*
- **For every owned planet:**
  - Remove Carrier Flag: BorgRebelPlanet
- **For every owned planet:**
  - **Where:**
    - **The star system:**
      - **Not:** Is the same as Target "homeSystem"
  - **Randomly choose one of:**
    - **50:**
      - **The star system:**
        - **Every System Planet:**
          - **Where:**
            - Has an owner
            - **The owner:**
              - Is the same as The root scope
          - Set Carrier Flag: BorgRebelPlanet
    - **50:**
- **Random Planet Within Border:**
  - **Where:**
    - **The star system:**
      - **None of these:**
        - Is the same as Target "homeSystem"
        - **Any System Planet:**
          - Is a colony
    - **Distance:**
      - Source: Root.Capital Scope
      - +5 Min Jumps
  - Remember this as target *"fleet_spawn_planet"*
  - **The star system:**
    - Create Borg Rebel Country: **yes**
- **The newly created country:**
  - Remember this globally as target *"borgRebelCountry"*
  - +0.01 Create Fleet From Naval Cap
  - **The newly created fleet:**
    - Rename to **""**
    - Set Location: Event Target:Fleet Spawn Planet
  - +0.01 Create Fleet From Naval Cap
  - **The newly created fleet:**
    - Rename to **""**
    - Set Location: Event Target:Fleet Spawn Planet
  - +0.01 Create Fleet From Naval Cap
  - **The newly created fleet:**
    - Rename to **""**
    - Set Location: Event Target:Fleet Spawn Planet
  - +0.01 Create Fleet From Naval Cap
  - **The newly created fleet:**
    - Rename to **""**
    - Set Location: Event Target:Fleet Spawn Planet
  - +0.01 Create Fleet From Naval Cap
  - **The newly created fleet:**
    - Rename to **""**
    - Set Location: Event Target:Fleet Spawn Planet
- Set variable *"base_rebel_strength"* = 5
- Set country flag *"recent_borg_rebellion_boost"* (360 days)
- Trigger event [STH_borg_story.6](https://www.stnewhorizons.org/ai/events/STH_borg_story.6.md) after 2 days

## Options (2)

1. The Collective will be made whole again.
2. Switch to \[borgRebelCountry.GetName\].

## Option 1 of 2: The Collective will be made whole again.

Button text key: `STH_borg_story.4.a`

### Effects

- **Target "borgRebelCountry":**
  - **The capital planet -> The star system:**
    - **Add Claims:**
      - Who: Root
      - +10 Num Of Claims
      - Show Notification: **no**

## Option 2 of 2: Switch to \[borgRebelCountry.GetName\].

Button text key: `STH_borg_story.4.b`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- **Target "borgRebelCountry":**
  - Set Player: Root

## Triggered By (2)

Events that fire this event:

- [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.1.md) (`STH_borg_story.1`) - via option 2 "Expend sufficient resources.", option 3 "Expend minimal resources."
- [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.1000.md) (`STH_borg_story.1000`) - via option 2 "Expend sufficient resources.", option 3 "Expend minimal resources."

## Triggers (1)

Events this event fires:

- [`STH_borg_story.6`](https://www.stnewhorizons.org/ai/events/STH_borg_story.6.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.1000.md) (`STH_borg_story.1000`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.1000.md) (`STH_borg_story.1000`)
- depth 1: [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.2.md) (`STH_borg_story.2`)
- depth 1: [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.3.md) (`STH_borg_story.3`)
- depth 1: [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.4.md) (`STH_borg_story.4`) <- **this event**
- depth 1: [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.5.md) (`STH_borg_story.5`)
- depth 2: [`STH_borg_story.6`](https://www.stnewhorizons.org/ai/events/STH_borg_story.6.md)
- depth 2: [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.1.md) (`STH_borg_story.1`)

## Flags set by this event

`recent_borg_rebellion_boost`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
