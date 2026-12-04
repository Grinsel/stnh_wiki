# Violent Disagreement

- **Type:** Event
- **ID:** `STH_dominion_flavour.2050`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.2050](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.2050)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Violent Disagreement (text key `STH_dominion_flavour.2050.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_jemHadarFighter1` ([image](https://www.stnewhorizons.org/pictures/jemHadarFighter1.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

The tensions between the \[Root.GetName\]'s Vorta and Jem'Hadar subjects is in many ways intended as one of the various methods of control the Founders employ to ensure the smooth running of the \[Root.Owner.GetName\].

Recently an argument between the \[Root.GetName\]'s Vorta overseer \[Root.Leader.GetName\] and \[Root.Leader.GetHerHis\] Jem'Hadar First has escalated and resulted in the death of \[Root.Leader.GetName\].

In ordinary circumstances the First would be executed, however given the theological nature of the argument and the apparent lack of respect \[Root.Leader.GetName\] showed to \[Root.Leader.GetHerHis\] gods in it, there is room for flexibility.

## Trigger Conditions

The event can only fire if:

- The owner exists
- **The owner:**
  - Is Changeling Empire: **yes**
  - The capital planet exists
  - **Any Owned Pop Species:**
    - Species class is **Gene-Engineered**
  - **Any Owned Pop Species:**
    - Species class is **Gene-Engineered**
- The leader exists
- **The leader:**
  - **The species:**
    - Species class is **Gene-Engineered**
  - Is Stnh Commander: **yes**
- Target "jemHadarSpecies" exists
- Target "vortaSpecies" exists

## Options (3)

1. The Jem'Hadar has proven his loyalty.
2. Activate \[Root.Leader.GetName\]'s clone.
3. Discipline is mandatory! Execute those involved.

## Option 1 of 3: The Jem'Hadar has proven his loyalty.

Button text key: `STH_dominion_flavour.2050.a`

**Tooltip:** *Jem'Hadar First is assigned as leader.* (key `STH_dominion_flavour.2050.a.tooltip`)

### Effects

- **The leader:**
  - **Kill leader:**
    - Show Notification: **no**
- ***Behind the scenes:***
  - **The owner:**
    - **Create a new leader:**
      - Class: Commander
      - Species: Event Target:JemHadarSpecies
      - Name:
      - Skill:
    - **The newly created leader:**
      - Set Jem Hadar Name: **yes**
      - Set Gender: Male
      - +4 Set Age
      - Remember this as target *"tempLeader"*
  - Assign leader: Target "tempLeader"

## Option 2 of 3: Activate \[Root.Leader.GetName\]'s clone.

Button text key: `STH_dominion_flavour.2050.b`

**Tooltip:** *\[Root.Leader.GetName\]'s clone is activated and assigned as leader.* (key `STH_dominion_flavour.2050.b.tooltip`)

### Effects

- **The owner:**
  - **Tooltip info:**
    - **The root scope -> The leader:**
      - **Kill leader:**
        - Show Notification: **no**
- **The leader:**
  - -200 Add Experience

## Option 3 of 3: Discipline is mandatory! Execute those involved.

Button text key: `STH_dominion_flavour.2050.c`

### Effects

- **The leader:**
  - **Kill leader:**
    - Show Notification: **no**
- **The owner:**
  - Medium Fixed Unity Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [`STH_dominion_flavour.2049`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2049.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_dominion_flavour.2049`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2049.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dominion_flavour.2049`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2049.md)
- depth 1: [Violent Disagreement](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2050.md) (`STH_dominion_flavour.2050`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
