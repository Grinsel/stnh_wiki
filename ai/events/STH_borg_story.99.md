# Captain and Borg Queen Dead

- **Type:** Event
- **ID:** `STH_borg_story.99`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.99](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.99)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Captain and Borg Queen Dead (text key `STH_borg_story.99.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgBattle5` ([image](https://www.stnewhorizons.org/pictures/borgBattle5.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

Captain and Borg Queen Dead

## Options (1)

1. A noble sacrifice.

## Option 1 of 1: A noble sacrifice.

Button text key: `STH_borg_story.99.a`

### Effects

- Add Relic: Skull of Borg Queen
- Set country flag *"first_contact_ship_victory_2"*
- Set country flag *"first_contact_queen_dead"*
- Set country flag *"first_contact_leader_dead"*
- Set country flag *"first_contact_ship_lives"*
- Trigger event [STH_borg_story.102](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md)
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_borg_collective"* is set
  - **Kill leader:**
    - Ruler: **yes**
    - Show Notification: **yes**
    - Heir: **no**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_first_contact_leader"* is set
  - **Kill leader:**
    - Show Notification: **yes**

### Triggers events

- [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md)

### Flags set

`first_contact_leader_dead`, `first_contact_queen_dead`, `first_contact_ship_lives`, `first_contact_ship_victory_2`

## Triggered By (1)

Events that fire this event:

- [`STH_borg_story.97`](https://www.stnewhorizons.org/ai/events/STH_borg_story.97.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md) - from option 1

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`)
- depth 1: [They went back and assimilated Earth](https://www.stnewhorizons.org/ai/events/STH_borg_story.73.md) (`STH_borg_story.73`)
- depth 2: [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.112.md) (`STH_borg_story.112`)
- depth 3: [First Contact Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.107.md) (`STH_borg_story.107`)
- depth 4: [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md)
- depth 5: [Captain and Borg Queen Dead](https://www.stnewhorizons.org/ai/events/STH_borg_story.99.md) (`STH_borg_story.99`) <- **this event**

## Flags set by this event

`first_contact_leader_dead`, `first_contact_queen_dead`, `first_contact_ship_lives`, `first_contact_ship_victory_2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
