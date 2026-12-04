# Federation War Council

- **Type:** Event
- **ID:** `STH_war_story.110`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.110](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.110)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Federation War Council (text key `STH_war_story.110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_war_story_events.txt`

## Description

The Romulan War has entered a dangerous new phase. Reports from Starfleet Command indicate that Romulan fleet movements around Cheron may offer us a chance to seize the initiative, but the Council remains divided over how much risk the young Federation should accept.

How shall we proceed?

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set
- Is player-controlled
- Is at war with Target "romulan star empire"
- **Not:** Country flag *"cheron_operation_pending"* is set
- **Not:** Global flag *"battle_of_cheron_started"* is set
- **Not:** Global flag *"battle_of_cheron_finished"* is set
- **Not:** Global flag *"battle_of_cheron_resolved"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"cheron_operation_pending"*
- Remove country flag *"cheron_plan_aggressive"*
- Remove country flag *"cheron_plan_measured"*
- Remove country flag *"cheron_plan_logistical"*
- Remove country flag *"cheron_intel_andorian"*
- Remove country flag *"cheron_intel_aenar"*

## Options (4)

1. Authorize a decisive strike.
2. Verify the intelligence before we commit.
3. Consolidate our logistics and prepare thoroughly.
4. Have the Andorian delegation review the intercepts.

## Option 1 of 4: Authorize a decisive strike.

Button text key: `STH_war_story.110.a`

### Effects

- Set country flag *"cheron_plan_aggressive"*
- Trigger event [STH_war_story.112](https://www.stnewhorizons.org/ai/events/STH_war_story.112.md) after 1 days

### Triggers events

- [`STH_war_story.112`](https://www.stnewhorizons.org/ai/events/STH_war_story.112.md)

### Flags set

`cheron_plan_aggressive`

## Option 2 of 4: Verify the intelligence before we commit.

Button text key: `STH_war_story.110.b`

### Effects

- Set country flag *"cheron_plan_measured"*
- Trigger event [STH_war_story.112](https://www.stnewhorizons.org/ai/events/STH_war_story.112.md) after 1 days

### Triggers events

- [`STH_war_story.112`](https://www.stnewhorizons.org/ai/events/STH_war_story.112.md)

### Flags set

`cheron_plan_measured`

## Option 3 of 4: Consolidate our logistics and prepare thoroughly.

Button text key: `STH_war_story.110.c`

### Effects

- Set country flag *"cheron_plan_logistical"*
- Trigger event [STH_war_story.112](https://www.stnewhorizons.org/ai/events/STH_war_story.112.md) after 1 days

### Triggers events

- [`STH_war_story.112`](https://www.stnewhorizons.org/ai/events/STH_war_story.112.md)

### Flags set

`cheron_plan_logistical`

## Option 4 of 4: Have the Andorian delegation review the intercepts.

Button text key: `STH_war_story.110.d`

### Shows if

The option is only shown if:

- **For any country where:**
  - Country flag *"andorian_empire"* is set OR Country flag *"cop_andoria"* is set

### Effects

- Set country flag *"cheron_plan_measured"*
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"andorian_empire"* is set OR Country flag *"cop_andoria"* is set
    - Remember this as target *"cheron_andorian_delegate"*
  - Trigger event [STH_war_story.111](https://www.stnewhorizons.org/ai/events/STH_war_story.111.md) after 1 days

### Triggers events

- [Andorian Intelligence Review](https://www.stnewhorizons.org/ai/events/STH_war_story.111.md) (`STH_war_story.111`)

### Flags set

`cheron_plan_measured`

## Triggered By (2)

Events that fire this event:

- [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`) - via option 1 "We will defend ourselves."
- [Confront the Romulans](https://www.stnewhorizons.org/ai/events/STH_war_story.51.md) (`STH_war_story.51`) - via option 2 "We declare War!"

## Triggers (2)

Events this event fires:

- [Andorian Intelligence Review](https://www.stnewhorizons.org/ai/events/STH_war_story.111.md) (`STH_war_story.111`) - from option 4
- [`STH_war_story.112`](https://www.stnewhorizons.org/ai/events/STH_war_story.112.md) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 34 events linked by triggering. Chain start: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`)
- depth 1: [Weak Federation](https://www.stnewhorizons.org/ai/events/STH_war_story.43.md) (`STH_war_story.43`)
- depth 2: [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`)
- depth 3: [Federation War Council](https://www.stnewhorizons.org/ai/events/STH_war_story.110.md) (`STH_war_story.110`) <- **this event**

## Flags set by this event

`cheron_operation_pending`, `cheron_plan_aggressive`, `cheron_plan_logistical`, `cheron_plan_measured`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
