# First Contact

- **Type:** Event
- **ID:** `STH_borg_story.104`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.104](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.104)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** First Contact (text key `STH_borg_story.104.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_first_contact` ([image](https://www.stnewhorizons.org/pictures/first_contact.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

First Contact

## Options (1)

1. Time to return to the future.

## Option 1 of 1: Time to return to the future.

Button text key: `STH_borg_story.104.a`

### Effects

- Set country flag *"first_contact_good"*
- Trigger event [STH_borg_story.110](https://www.stnewhorizons.org/ai/events/STH_borg_story.110.md) after 2 days
- Add Relic: A memento from humanity's First Contact
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"sth_first_contact_fleet"* is set
  - Set Event Locked: **no**

### Triggers events

- [Borg Invasion defeated](https://www.stnewhorizons.org/ai/events/STH_borg_story.110.md) (`STH_borg_story.110`)

### Flags set

`first_contact_good`

## Triggered By (1)

Events that fire this event:

- [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Borg Invasion defeated](https://www.stnewhorizons.org/ai/events/STH_borg_story.110.md) (`STH_borg_story.110`) - from option 1

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`)
- depth 1: [They went back and assimilated Earth](https://www.stnewhorizons.org/ai/events/STH_borg_story.73.md) (`STH_borg_story.73`)
- depth 2: [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.112.md) (`STH_borg_story.112`)
- depth 3: [First Contact Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.107.md) (`STH_borg_story.107`)
- depth 4: [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md)
- depth 5: [First Contact](https://www.stnewhorizons.org/ai/events/STH_borg_story.104.md) (`STH_borg_story.104`) <- **this event**

## Flags set by this event

`first_contact_good`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
