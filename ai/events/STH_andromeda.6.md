# There is another ship entering the battle

- **Type:** Event
- **ID:** `STH_andromeda.6`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.6](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** There is another ship entering the battle (text key `STH_andromeda.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_universe_class` ([image](https://www.stnewhorizons.org/pictures/universe_class.webp))
- **Source file:** `STH_andromedan_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

\[Root.GetRulerName\] we are detecting a temporal energy surge and a vortex is opening, there is another ship entering the battle... it is opening hailing frequencies, it's the Enterprise?!

## Description variant 2 of 2

\[Root.GetRulerName\] we are detecting a temporal energy surge and a vortex is opening, there is another ship entering the battle... it is opening hailing frequencies, it claims to be the USS Voyager?!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **50:**
    - Set country flag *"enterprise_j_spawn"*
  - **50:**
    - Set country flag *"voyager_j_spawn"*

## Options (1)

1. That's Impossible.

## Option 1 of 1: That's Impossible.

Button text key: `STH_andromeda.6.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Spawn Hero Ship ENT J: **yes**
      - **The newly created fleet:**
        - Transfer ownership to: The root scope
        - **Set Location:**
          - **Target:** event_target:andromeda_pre_planet_3
          - +400 Distance
          - Angle:
    - **50:**
      - Spawn Hero Ship VOY J: **yes**
      - **The newly created fleet:**
        - Transfer ownership to: The root scope
        - **Set Location:**
          - **Target:** event_target:andromeda_pre_planet_3
          - +400 Distance
          - Angle:

## Triggered By (1)

Events that fire this event:

- [\[andromeda_pre_planet_3.GetName\] under attack](https://www.stnewhorizons.org/ai/events/STH_andromeda.5.md) (`STH_andromeda.5`) - via option 1 "Battle Stations."

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`)
- depth 1: [Clues found](https://www.stnewhorizons.org/ai/events/STH_andromeda.3.md) (`STH_andromeda.3`)
- depth 2: [\[andromeda_pre_planet_3.GetName\] under attack](https://www.stnewhorizons.org/ai/events/STH_andromeda.5.md) (`STH_andromeda.5`)
- depth 3: [There is another ship entering the battle](https://www.stnewhorizons.org/ai/events/STH_andromeda.6.md) (`STH_andromeda.6`) <- **this event**

## Flags set by this event

`enterprise_j_spawn`, `voyager_j_spawn`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
