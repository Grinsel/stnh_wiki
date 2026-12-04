# Let Sleeping Borg Lie

- **Type:** Event
- **ID:** `STH_prodigy.87`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.87](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.87)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** Let Sleeping Borg Lie (text key `STH_prodigy.87.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_borgTMPEra` ([image](https://www.stnewhorizons.org/pictures/borgTMPEra.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description

As the crew of the Protostar await for the return of Zero, they receive a communication from the Cube.

The assimilated form of Zero appears on screen and utters the chilling phrase 'You will be assimilated'.

As the Borg collective add other crew to their collective, Starfleet once again becomes of interest to the Collective.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Abort Situation: This
- ***Behind the scenes:***
  - **The owner:**
    - Set country flag *"the_borg_have_noticed_us"* (600 days)
  - **Pick a random country:**
    - **Where:**
      - Country flag *"the_borg_collective"* is set
    - Trigger event [STH_borg_story.50](https://www.stnewhorizons.org/ai/events/STH_borg_story.50.md) after 30 days

### Triggers events

- [Assimilation Target Identified](https://www.stnewhorizons.org/ai/events/STH_borg_story.50.md) (`STH_borg_story.50`)

### Flags set

`the_borg_have_noticed_us`

## Triggers (1)

Events this event fires:

- [Assimilation Target Identified](https://www.stnewhorizons.org/ai/events/STH_borg_story.50.md) (`STH_borg_story.50`) - from option 1

## Event Chain

Part of a chain of 24 events linked by triggering. Chain start: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md)
- depth 1: [`STH_borg.1023`](https://www.stnewhorizons.org/ai/events/STH_borg.1023.md)
- depth 2: [Assimilation Target Identified](https://www.stnewhorizons.org/ai/events/STH_borg_story.50.md) (`STH_borg_story.50`)
- depth 3: [Let Sleeping Borg Lie](https://www.stnewhorizons.org/ai/events/STH_prodigy.87.md) (`STH_prodigy.87`) <- **this event**

## Flags set by this event

`the_borg_have_noticed_us`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
