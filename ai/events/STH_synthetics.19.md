# A new leader takes on the mantel

- **Type:** Event
- **ID:** `STH_synthetics.19`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.19](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.19)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** A new leader takes on the mantel (text key `STH_synthetics.19.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_laSirenaCrashed` ([image](https://www.stnewhorizons.org/pictures/la_sirenaCrashed.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description

The loss of the former captain of La Sirena is a huge blow and felt throughout the fleet. Their status as a legend will continue on.

However the mission must continue and luckily a new leader has stepped up to fill the shoes of their departed comrade. \[la_sirena_crew_leader.GetName\] has offered to complete the mission that their former mentor was unable to complete. Through some clever bargaining we have obtained the sister ship, La Sirena to continue the mission.

## Trigger Conditions

The event can only fire if:

- **Not:** Target "la sirena crew leader" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **For any owned leader where:**
    - Is Stnh Commander: OR Is Hero: OR Is Heroic Leader:
- **Then do:**
  - **Pick a random owned leader:**
    - **Where:**
      - Is Stnh Commander: OR Is Hero: OR Is Heroic Leader:
    - Gain trait: **Loyal Leader**
    - Set leader flag *"la_sirena_crew_leader"*
    - Remember this as target *"la_sirena_crew_leader"*
- **Otherwise:**
  - **Pick a random owned leader:**
    - **Where:**
      - Has Total Skill: at least 3
    - Gain trait: **Loyal Leader**
    - Set leader flag *"la_sirena_crew_leader"*
    - Remember this globally as target *"la_sirena_crew_leader"*

## Options (1)

1. Good Luck.

## Option 1 of 1: Good Luck.

Button text key: `STH_synthetics.19.a`

### Effects

- **The owner:**
  - **Create a new fleet:**
    - Name: La Sirene
    - **Settings:**
      - Spawn Debris: **yes**
      - Is Boss: **yes**
- **The newly created fleet:**
  - Transfer ownership to: The root scope
  - **Create a new ship:**
    - Name: La Sirene
    - Design: La Sirena
  - **Set Location:**
    - **Target:** root.capital_scope
    - +50 Distance
    - Angle:
  - Set fleet flag *"the_la_sirena"*
  - Apply modifier **"Dedicated Named Vessel"**
  - Apply modifier **"TNG2"**
  - Set Leader: Event Target:La Sirena Crew Leader
- **The newly created ship:**
  - Set ship flag *"the_la_sirena"*
  - Remember this globally as target *"the_la_sirena"*

### Flags set

`the_la_sirena`

## Triggered By (1)

Events that fire this event:

- [`STH_synthetics.17`](https://www.stnewhorizons.org/ai/events/STH_synthetics.17.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_synthetics.17`](https://www.stnewhorizons.org/ai/events/STH_synthetics.17.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_synthetics.17`](https://www.stnewhorizons.org/ai/events/STH_synthetics.17.md)
- depth 1: [La Sirena Destroyed](https://www.stnewhorizons.org/ai/events/STH_synthetics.18.md) (`STH_synthetics.18`)
- depth 1: [A new leader takes on the mantel](https://www.stnewhorizons.org/ai/events/STH_synthetics.19.md) (`STH_synthetics.19`) <- **this event**

## Flags set by this event

`la_sirena_crew_leader`, `the_la_sirena`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
