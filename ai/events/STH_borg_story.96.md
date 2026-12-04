# The Queen

- **Type:** Event
- **ID:** `STH_borg_story.96`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.96](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.96)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** The Queen (text key `STH_borg_story.96.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgQueen` ([image](https://www.stnewhorizons.org/pictures/borgQueen.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

The heart of the Borg Collective was hot and oppressive with water vapour hanging heavy in the air. As \[sth_first_contact_leader.GetName\] enters the domain of the Borg Queen a cloying voice calls out welcoming the Captain to watch humanities future's end as a nameless drone deactivates the self destruct routine as full control is handed over to the hive mind. The Queen offers the Captain the choice to join the Collective willingly or by force as a drone. But just then an idea flickers through the Captains mind as the plasma coolant conduit is just visible behind the Queen.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **For any owned leader where:**
    - Leader flag *"sth_first_contact_leader"* is set
    - Has Total Skill: at least 4
- **Then do:**
  - **The owner:**
    - Set country flag *"sth_first_contact_leader_bonus"*
- **Otherwise:**
  - **The owner:**
    - Set country flag *"sth_first_contact_leader_no_bonus"*

## Options (2)

1. Fight the Queen.
2. Attempt to trick the Queen.

## Option 1 of 2: Fight the Queen.

Button text key: `STH_borg_story.96.a`

### Effects

- Set country flag *"first_contact_fight_queen"*
- Set country flag *"first_contact_blow_up"*
- Trigger event [STH_borg_story.97](https://www.stnewhorizons.org/ai/events/STH_borg_story.97.md)

### Triggers events

- [`STH_borg_story.97`](https://www.stnewhorizons.org/ai/events/STH_borg_story.97.md)

### Flags set

`first_contact_blow_up`, `first_contact_fight_queen`

## Option 2 of 2: Attempt to trick the Queen.

Button text key: `STH_borg_story.96.b`

### Effects

- Set country flag *"first_contact_trick_queen"*
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **20:**
      - **Modifier:**
        - `factor = 20`
        - **For any owned leader where:**
          - Leader flag *"sth_first_contact_leader"* is set
          - Is Hero: **yes**
      - Trigger event [STH_borg_story.98](https://www.stnewhorizons.org/ai/events/STH_borg_story.98.md)
    - **20:**
      - Trigger event [STH_borg_story.100](https://www.stnewhorizons.org/ai/events/STH_borg_story.100.md)
    - **10:**
      - Trigger event [STH_borg_story.101](https://www.stnewhorizons.org/ai/events/STH_borg_story.101.md)

### Triggers events

- [Her reign is over](https://www.stnewhorizons.org/ai/events/STH_borg_story.98.md) (`STH_borg_story.98`)
- [Resistance is Futile](https://www.stnewhorizons.org/ai/events/STH_borg_story.100.md) (`STH_borg_story.100`)
- [A noble sacrifice.](https://www.stnewhorizons.org/ai/events/STH_borg_story.101.md) (`STH_borg_story.101`)

### Flags set

`first_contact_trick_queen`

## Triggered By (1)

Events that fire this event:

- [This far, no further!](https://www.stnewhorizons.org/ai/events/STH_borg_story.95.md) (`STH_borg_story.95`) - via option 2 "Confront the Queen."

## Triggers (4)

Events this event fires:

- [`STH_borg_story.97`](https://www.stnewhorizons.org/ai/events/STH_borg_story.97.md) - from option 1
- [Her reign is over](https://www.stnewhorizons.org/ai/events/STH_borg_story.98.md) (`STH_borg_story.98`) - from option 2
- [Resistance is Futile](https://www.stnewhorizons.org/ai/events/STH_borg_story.100.md) (`STH_borg_story.100`) - from option 2
- [A noble sacrifice.](https://www.stnewhorizons.org/ai/events/STH_borg_story.101.md) (`STH_borg_story.101`) - from option 2

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`)
- depth 1: [They went back and assimilated Earth](https://www.stnewhorizons.org/ai/events/STH_borg_story.73.md) (`STH_borg_story.73`)
- depth 2: [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.112.md) (`STH_borg_story.112`)
- depth 3: [First Contact Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.107.md) (`STH_borg_story.107`)
- depth 4: [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md)
- depth 5: [Resistance is Futile](https://www.stnewhorizons.org/ai/events/STH_borg_story.100.md) (`STH_borg_story.100`)
- depth 6: [The Queen](https://www.stnewhorizons.org/ai/events/STH_borg_story.96.md) (`STH_borg_story.96`) <- **this event**

## Flags set by this event

`first_contact_blow_up`, `first_contact_fight_queen`, `first_contact_trick_queen`, `sth_first_contact_leader_bonus`, `sth_first_contact_leader_no_bonus`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
