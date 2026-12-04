# Commander Gains Trait

- **Type:** Event
- **ID:** `leader.18`
- **Listed in:** [Events > leader](https://www.stnewhorizons.org/ai/events/groups/leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=leader&selectedEvent=leader.18](https://www.stnewhorizons.org/events.html?namespace=leader&selectedEvent=leader.18)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `leader` (faction: generic, category: misc, 20 events)
- **Title:** Commander Gains Trait (text key `admiral_trait_gain`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `GFX_evt_federation_fleet` ([image](https://www.stnewhorizons.org/pictures/federation_fleet.webp))
- **Source file:** `leader_events_1.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

\[officer.GetName\] has grown more nimble in the handling of our fleets.

**Condition** (this text is used if):

- **The owner:**
  - Has Organic Drone Species: **yes**

## Description variant 2 of 3

\[officer.GetName\] has updated its operational heuristics for fleet management.

**Condition** (this text is used if):

- **The owner:**
  - Has Synthetic Drone Authority: **yes**

## Description variant 3 of 3

While in command of \[Root.GetName\], Commander \[officer.GetName\] has learned to carefully nurse \[officer.GetHisHer\] supplies to significantly reduce ship operating costs across the board.

**Condition** (this text is used if):

- **The owner:**
  - Does not have a drone authority

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is a normal country
- Ship class is **Military Ship**
- **The fleet:**
  - The leader exists
  - Num Ships: more than 1
  - **The leader:**
    - Is Stnh Commander: **yes**
    - Num Traits: fewer than 3
    - **Not:** Has trait **Fleet Logistician**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - **The leader:**
    - Remember this as target *"officer"*

## Options (1)

1. Good.

## Option 1 of 1: Good.

Button text key: `GOOD`

### Effects

- **If the following is true:**
  - **The owner:**
    - **Not:** Has Synthetic Drone Authority:
- **Then do:**
  - **The fleet:**
    - **The leader:**
      - Gain trait: **Fleet Logistician**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
