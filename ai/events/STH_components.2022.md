# \[fromfrom.GetName\] Assimilated

- **Type:** Event
- **ID:** `STH_components.2022`
- **Listed in:** [Events > STH_components](https://www.stnewhorizons.org/ai/events/groups/sth-components.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.2022](https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.2022)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_components` (faction: generic, category: misc, 49 events)
- **Title:** \[fromfrom.GetName\] Assimilated (text key `STH_components.2022.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `borg_room` ([image](https://www.stnewhorizons.org/pictures/borg_room.webp))
- **Source file:** `STH_component_events.txt`

## Description

An important tactical asset has been captured, designated \[fromfrom.GetName\] and brought to an assimilation chamber to being to process of being integrated into the collective.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **Clone a leader:**
    - **Target:** fromfrom
    - **Effect:**
      - Remember this as target *"assimilated_commander_by"*
      - *@root = true*

## Options (2)

1. They will make an excellent drone.
2. Release the prisoner on \[this.GetHomeWorldName\].

## Option 1 of 2: They will make an excellent drone.

Button text key: `STH_components.2022.a`

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 18`
  - `min = 250`
  - `max = 1500`
- `event_target:assimilated_commander_by = true`
- **@Root:**
  - Lose trait: **Partially Assimilated**
  - Assimilate Leader 1: **yes**
- Gain 100 intel on The source

## Option 2 of 2: Release the prisoner on \[this.GetHomeWorldName\].

Button text key: `grand_archive.9010.b`

### Effects

- **Randomly choose one of:**
  - **50:**
    - Add Assimilation Unity Bonus: **yes**
  - **50:**
    - Add Assimilation Research Bonus: **yes**
- Gain 100 intel on The source

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **The source's source:**
    - **Kill leader:**
      - Show Notification: **no**

## Triggered By (1)

Events that fire this event:

- [\[fromfrom.GetName\] Assimilated](https://www.stnewhorizons.org/ai/events/STH_components.2021.md) (`STH_components.2021`) - via option 1 "Attempt to rescue \[fromfrom.GetName\].", option 2 "Accept \[fromfrom.GetName\]'s fate."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [\[fromfrom.GetName\] Assimilated](https://www.stnewhorizons.org/ai/events/STH_components.2021.md) (`STH_components.2021`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [\[fromfrom.GetName\] Assimilated](https://www.stnewhorizons.org/ai/events/STH_components.2021.md) (`STH_components.2021`)
- depth 1: [\[fromfrom.GetName\] Assimilated](https://www.stnewhorizons.org/ai/events/STH_components.2022.md) (`STH_components.2022`) <- **this event**
- depth 1: [Attempt Failed](https://www.stnewhorizons.org/ai/events/STH_components.2023.md) (`STH_components.2023`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
