# Leadership Challenge

- **Type:** Event
- **ID:** `STH_klingon_flavour.1`
- **Listed in:** [Events > STH_klingon_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_flavour&selectedEvent=STH_klingon_flavour.1](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_flavour&selectedEvent=STH_klingon_flavour.1)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_klingon_flavour` (faction: klingon, category: misc, 17 events)
- **Title:** Leadership Challenge (text key `STH_klingon_flavour.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_klingonLeadership1` ([image](https://www.stnewhorizons.org/pictures/klingonLeadership1.webp))
- **Source file:** `STH_klingon_flavour_events.txt`

## Description

Discontent has been growing among the crew of the \[Root.GetFleetName\], unhappy with Captain \[Root.GetLeaderName\]'s lack of thirst for combat. The Executive Officer, \[challengingOfficer.GetName\] begins to hear rumours of a mutiny led by the Chief Engineer.

A confrontation occurs in Main Engineering between them but after a brief fight the Chief convinces \[challengingOfficer.GetHerHim\] that Captain \[Root.GetLeaderName\] is unfit to command. Storming the bridge, \[challengingOfficer.GetName\] declares this to the Captain and challenges \[officer.GetHerHim\] to a fight to the death for command of the ship.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Species class is **Humanoid**
- The leader exists
- **The leader:**
  - **The species:**
    - Species class is **Humanoid**
  - **Not:** Has trait **Hero of the Empire**
- Is In Combat: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"officer"*
- **If the following is true:**
  - **The leader:**
    - Is Stnh Commander: **yes**
- **Then do:**
  - **The owner:**
    - **Create a new leader:**
      - Class: Commander
      - Species: Owner Species
      - Name:
      - +1 Skill
- **If the following is true:**
  - **The leader:**
    - Is Military Leader: **yes**
- **Then do:**
  - **The owner:**
    - **Create a new leader:**
      - Class: Commander
      - Species: Owner Species
      - Name:
      - +1 Skill
- **If the following is true:**
  - **The leader:**
    - Leader Class: Scientist
- **Then do:**
  - **The owner:**
    - **Create a new leader:**
      - Class: Scientist
      - Species: Owner Species
      - Name:
      - +1 Skill
- **The newly created leader:**
  - Remember this as target *"challengingOfficer"*
  - Exile leader as: challengingOfficer

## Options (1)

1. The challenge is accepted!

## Option 1 of 1: The challenge is accepted!

Button text key: `STH_klingon_flavour.1.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **20:**
      - **Modifier:**
        - `factor = 1.25`
        - **The leader:**
          - +2 Has Total Skill
      - **Modifier:**
        - `factor = 1.5`
        - **The leader:**
          - +3 Has Total Skill
      - **Modifier:**
        - `factor = 1.75`
        - **The leader:**
          - +4 Has Total Skill
      - **Modifier:**
        - `factor = 2`
        - **The leader:**
          - +5 Has Total Skill
      - **Modifier:**
        - `factor = 3`
        - **The leader:**
          - +6 Has Total Skill
      - **Modifier:**
        - `factor = 3.5`
        - **The leader:**
          - +7 Has Total Skill
      - **Modifier:**
        - `factor = 4`
        - **The leader:**
          - +8 Has Total Skill
      - **Modifier:**
        - `factor = 4.5`
        - **The leader:**
          - +9 Has Total Skill
      - **Modifier:**
        - `factor = 5`
        - **The leader:**
          - +10 Has Total Skill
      - Trigger event [STH_klingon_flavour.2](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.2.md) after 1 days
      - **Modifier:**
        - `add = 10`
        - **The leader:**
          - Has trait **Resilient**
    - **20:**
      - **Modifier:**
        - `factor = 1`
        - **The leader:**
          - +2 Has Total Skill
      - **Modifier:**
        - `factor = 1.25`
        - **The leader:**
          - +3 Has Total Skill
      - **Modifier:**
        - `factor = 1.5`
        - **The leader:**
          - +4 Has Total Skill
      - **Modifier:**
        - `factor = 1.75`
        - **The leader:**
          - +5 Has Total Skill
      - **Modifier:**
        - `factor = 2`
        - **The leader:**
          - +6 Has Total Skill
      - **Modifier:**
        - `factor = 2.5`
        - **The leader:**
          - +7 Has Total Skill
      - **Modifier:**
        - `factor = 3`
        - **The leader:**
          - +8 Has Total Skill
      - **Modifier:**
        - `factor = 3.5`
        - **The leader:**
          - +9 Has Total Skill
      - **Modifier:**
        - `factor = 4.5`
        - **The leader:**
          - +10 Has Total Skill
      - **Modifier:**
        - `add = -5`
        - **The leader:**
          - Has trait **Resilient**
      - **Modifier:**
        - `add = 5`
        - **The leader:**
          - Has trait **Aggressive**
      - Trigger event [STH_klingon_flavour.3](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.3.md) after 1 days
    - **20:**
      - **Modifier:**
        - `factor = 1.25`
        - **The leader:**
          - +2 Has Total Skill
      - **Modifier:**
        - `factor = 1.5`
        - **The leader:**
          - +3 Has Total Skill
      - **Modifier:**
        - `factor = 1.75`
        - **The leader:**
          - +4 Has Total Skill
      - **Modifier:**
        - `factor = 2`
        - **The leader:**
          - +5 Has Total Skill
      - **Modifier:**
        - `factor = 3`
        - **The leader:**
          - +6 Has Total Skill
      - **Modifier:**
        - `factor = 3.5`
        - **The leader:**
          - +7 Has Total Skill
      - **Modifier:**
        - `factor = 4`
        - **The leader:**
          - +8 Has Total Skill
      - **Modifier:**
        - `factor = 4.5`
        - **The leader:**
          - +9 Has Total Skill
      - **Modifier:**
        - `factor = 5`
        - **The leader:**
          - +10 Has Total Skill
      - **Modifier:**
        - `add = 5`
        - **The leader:**
          - Has trait **Cautious**
      - Trigger event [STH_klingon_flavour.4](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.4.md) after 1 days
    - **40:**
      - **Modifier:**
        - `factor = 5`
        - **The leader:**
          - Has trait **Lethargic**
      - **Modifier:**
        - `factor = 5`
        - **The leader:**
          - Has trait **Carefree**
      - Trigger event [STH_klingon_flavour.5](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.5.md) after 1 days

### Triggers events

- [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.2.md) (`STH_klingon_flavour.2`)
- [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.3.md) (`STH_klingon_flavour.3`)
- [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.4.md) (`STH_klingon_flavour.4`)
- [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.5.md) (`STH_klingon_flavour.5`)

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_flavour.0`](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.0.md) - via its own effects (not a specific option)

## Triggers (4)

Events this event fires:

- [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.2.md) (`STH_klingon_flavour.2`) - from option 1
- [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.3.md) (`STH_klingon_flavour.3`) - from option 1
- [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.4.md) (`STH_klingon_flavour.4`) - from option 1
- [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.5.md) (`STH_klingon_flavour.5`) - from option 1

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.1.md) (`STH_klingon_flavour.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.1.md) (`STH_klingon_flavour.1`) <- **this event**
- depth 1: [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.2.md) (`STH_klingon_flavour.2`)
- depth 1: [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.3.md) (`STH_klingon_flavour.3`)
- depth 1: [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.4.md) (`STH_klingon_flavour.4`)
- depth 1: [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.5.md) (`STH_klingon_flavour.5`)
- depth 1: [`STH_klingon_flavour.0`](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.0.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
