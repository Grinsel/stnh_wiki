# Andorian Intelligence Review

- **Type:** Event
- **ID:** `STH_war_story.111`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.111](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.111)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Andorian Intelligence Review (text key `STH_war_story.111.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_war_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The Andorian delegation does not come alone. Attached to their briefing are Aenar pattern analyses, unusual but disturbingly precise assessments of Romulan fleet movement, staging discipline, and probable feint routes around Cheron. Starfleet Command cannot fully explain how the conclusions were reached, but the operational picture they provide is sharper than anything currently on the table.

## Description variant 2 of 2

The Andorian delegation arrives with a blunt recommendation: the Federation should stop treating Cheron as a vague suspicion and start treating it as a live operational target. Their officers have reviewed the intercepts and frontier reports and believe the Romulans are exposing more of their staging pattern than they realise.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set
- Is player-controlled
- Is at war with Target "romulan star empire"
- Country flag *"cheron_operation_pending"* is set
- Target "cheron andorian delegate" exists

## Options (2)

1. Incorporate their analysis into the strike plan.
2. Thank them, but let Starfleet proceed alone.

## Option 1 of 2: Incorporate their analysis into the strike plan.

Button text key: `STH_war_story.111.a`

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - Target "aenarSpecies" exists
  - **Then do:**
    - Set country flag *"cheron_intel_aenar"*
  - **Otherwise:**
    - Set country flag *"cheron_intel_andorian"*
  - Trigger event [STH_war_story.112](https://www.stnewhorizons.org/ai/events/STH_war_story.112.md) after 1 days

### Triggers events

- [`STH_war_story.112`](https://www.stnewhorizons.org/ai/events/STH_war_story.112.md)

### Flags set

`cheron_intel_aenar`, `cheron_intel_andorian`

## Option 2 of 2: Thank them, but let Starfleet proceed alone.

Button text key: `STH_war_story.111.b`

### Effects

- Trigger event [STH_war_story.112](https://www.stnewhorizons.org/ai/events/STH_war_story.112.md) after 1 days

### Triggers events

- [`STH_war_story.112`](https://www.stnewhorizons.org/ai/events/STH_war_story.112.md)

## Triggered By (1)

Events that fire this event:

- [Federation War Council](https://www.stnewhorizons.org/ai/events/STH_war_story.110.md) (`STH_war_story.110`) - via option 4 "Have the Andorian delegation review the intercepts."

## Triggers (1)

Events this event fires:

- [`STH_war_story.112`](https://www.stnewhorizons.org/ai/events/STH_war_story.112.md) - from option 1, option 2

## Event Chain

Part of a chain of 34 events linked by triggering. Chain start: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`)
- depth 1: [Weak Federation](https://www.stnewhorizons.org/ai/events/STH_war_story.43.md) (`STH_war_story.43`)
- depth 2: [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`)
- depth 3: [Federation War Council](https://www.stnewhorizons.org/ai/events/STH_war_story.110.md) (`STH_war_story.110`)
- depth 4: [Andorian Intelligence Review](https://www.stnewhorizons.org/ai/events/STH_war_story.111.md) (`STH_war_story.111`) <- **this event**

## Flags set by this event

`cheron_intel_aenar`, `cheron_intel_andorian`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
