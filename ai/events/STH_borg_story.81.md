# This is no time to argue about time

- **Type:** Event
- **ID:** `STH_borg_story.81`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.81](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.81)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** This is no time to argue about time (text key `STH_borg_story.81.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_montanaAttack2` ([image](https://www.stnewhorizons.org/pictures/montanaAttack2.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

The legendary Doctor Cochrane sits opposite nursing one of a dozen half empty bottle of Tequila, the scientist may have been drunk, but he certainly was no fool and did not buy the teams cover story. Breaking cover could disrupt the timeline, but the doctor is essential to completing the mission.

## Options (4)

1. Reveal the truth.
2. Maintain the cover story.
3. Reveal the truth.
4. Maintain the cover story.

## Option 1 of 4: Reveal the truth.

Button text key: `STH_borg_story.81.a`

### Shows if

The option is only shown if:

- Country flag *"first_contact_captain"* is set

### Effects

- Trigger event [STH_borg_story.82](https://www.stnewhorizons.org/ai/events/STH_borg_story.82.md)
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **70:**
      - Set country flag *"first_contact_commander_reveal_good"*
    - **30:**
      - Set country flag *"first_contact_commander_reveal_bad"*

### Triggers events

- [The Borg advance](https://www.stnewhorizons.org/ai/events/STH_borg_story.82.md) (`STH_borg_story.82`)

### Flags set

`first_contact_commander_reveal_bad`, `first_contact_commander_reveal_good`

## Option 2 of 4: Maintain the cover story.

Button text key: `STH_borg_story.81.b`

### Shows if

The option is only shown if:

- Country flag *"first_contact_captain"* is set

### Effects

- Trigger event [STH_borg_story.82](https://www.stnewhorizons.org/ai/events/STH_borg_story.82.md)
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
      - Set country flag *"first_contact_commander_lie_good"*
    - **40:**
      - Set country flag *"first_contact_commander_lie_bad"*

### Triggers events

- [The Borg advance](https://www.stnewhorizons.org/ai/events/STH_borg_story.82.md) (`STH_borg_story.82`)

### Flags set

`first_contact_commander_lie_bad`, `first_contact_commander_lie_good`

## Option 3 of 4: Reveal the truth.

Button text key: `STH_borg_story.81.c`

### Shows if

The option is only shown if:

- Country flag *"first_contact_commander"* is set

### Effects

- Trigger event [STH_borg_story.82](https://www.stnewhorizons.org/ai/events/STH_borg_story.82.md)
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **90:**
      - Set country flag *"first_contact_captain_reveal_good"*
    - **10:**
      - Set country flag *"first_contact_captain_reveal_bad"*

### Triggers events

- [The Borg advance](https://www.stnewhorizons.org/ai/events/STH_borg_story.82.md) (`STH_borg_story.82`)

### Flags set

`first_contact_captain_reveal_bad`, `first_contact_captain_reveal_good`

## Option 4 of 4: Maintain the cover story.

Button text key: `STH_borg_story.81.d`

### Shows if

The option is only shown if:

- Country flag *"first_contact_commander"* is set

### Effects

- Trigger event [STH_borg_story.82](https://www.stnewhorizons.org/ai/events/STH_borg_story.82.md)
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **90:**
      - Set country flag *"first_contact_captain_lie_good"*
    - **20:**
      - Set country flag *"first_contact_captain_lie_bad"*

### Triggers events

- [The Borg advance](https://www.stnewhorizons.org/ai/events/STH_borg_story.82.md) (`STH_borg_story.82`)

### Flags set

`first_contact_captain_lie_bad`, `first_contact_captain_lie_good`

## Triggered By (2)

Events that fire this event:

- [Borg on \[sth_first_contact_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.79.md) (`STH_borg_story.79`) - via option 2 "Hold position."
- [Borg on \[sth_first_contact_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.80.md) (`STH_borg_story.80`) - via option 1 "Retreat!"

## Triggers (1)

Events this event fires:

- [The Borg advance](https://www.stnewhorizons.org/ai/events/STH_borg_story.82.md) (`STH_borg_story.82`) - from option 1, option 2, option 3, option 4

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`); this event is at depth 12.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`)
- depth 1: [They went back and assimilated Earth](https://www.stnewhorizons.org/ai/events/STH_borg_story.73.md) (`STH_borg_story.73`)
- depth 2: [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.112.md) (`STH_borg_story.112`)
- depth 3: [First Contact Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.107.md) (`STH_borg_story.107`)
- depth 4: [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md)
- depth 5: [This far, no further!](https://www.stnewhorizons.org/ai/events/STH_borg_story.95.md) (`STH_borg_story.95`)
- depth 6: [Warp speed achieved](https://www.stnewhorizons.org/ai/events/STH_borg_story.91.md) (`STH_borg_story.91`)
- depth 7: [The flight of the Phoenix](https://www.stnewhorizons.org/ai/events/STH_borg_story.90.md) (`STH_borg_story.90`)
- depth 8: [The flight of the Phoenix](https://www.stnewhorizons.org/ai/events/STH_borg_story.89.md) (`STH_borg_story.89`)
- depth 9: [The Interplexing Beacon destroyed](https://www.stnewhorizons.org/ai/events/STH_borg_story.84.md) (`STH_borg_story.84`)
- depth 10: [The outer hull](https://www.stnewhorizons.org/ai/events/STH_borg_story.83.md) (`STH_borg_story.83`)
- depth 11: [The Borg advance](https://www.stnewhorizons.org/ai/events/STH_borg_story.82.md) (`STH_borg_story.82`)
- depth 12: [This is no time to argue about time](https://www.stnewhorizons.org/ai/events/STH_borg_story.81.md) (`STH_borg_story.81`) <- **this event**

## Flags set by this event

`first_contact_captain_lie_bad`, `first_contact_captain_lie_good`, `first_contact_captain_reveal_bad`, `first_contact_captain_reveal_good`, `first_contact_commander_lie_bad`, `first_contact_commander_lie_good`, `first_contact_commander_reveal_bad`, `first_contact_commander_reveal_good`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
