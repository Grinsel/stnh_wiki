# Flight of the Raven

- **Type:** Event
- **ID:** `STH_borg_story.312`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.312](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.312)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Flight of the Raven (text key `STH_borg_story.312.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_raven_class` ([image](https://www.stnewhorizons.org/pictures/raven_class.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

Scientific Report - Final report received from the USS Raven

This might be our final report for sometime, we are tracking the Cube that we have nicknamed 'Rubics' across the sector and believe it is about to enter a conduit of some sort. Our multi-adaptive shielding has kept us safe so far, the effects of the conduit are having some unusual effects on our shields, but my husband and I are determined to .... Transmission lost

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - **The leader:**
    - Remember this as target *"raven_leader"*

## Options (1)

1. We've lost contact with the Raven.

## Option 1 of 1: We've lost contact with the Raven.

Button text key: `STH_borg_story.312.a`

### Effects

- **The owner:**
  - **If the following is true:**
    - **For any relation where:**
      - Country flag *"the_borg_collective"* is set
  - **Then do:**
    - **Add Intel Report:**
      - Category: Technology
      - +1 Level
      - `days = 360`
      - Who: Event Target:BorgCollective
    - **Add Intel Report:**
      - Category: Military
      - +1 Level
      - `days = 360`
      - Who: Event Target:BorgCollective
    - Gain 10 intel on Target "borgCollective"
- **The fleet:**
  - **The leader:**
    - **Kill leader:**
      - Show Notification: **yes**
- Destroy Ship: THIS
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"the_borg_collective"* is set
    - Trigger event [STH_borg_story.313](https://www.stnewhorizons.org/ai/events/STH_borg_story.313.md) after 3 days

### Triggers events

- [Borg Tactical Update](https://www.stnewhorizons.org/ai/events/STH_borg_story.313.md) (`STH_borg_story.313`)

## Triggered By (1)

Events that fire this event:

- [`STH_borg_story.314`](https://www.stnewhorizons.org/ai/events/STH_borg_story.314.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Borg Tactical Update](https://www.stnewhorizons.org/ai/events/STH_borg_story.313.md) (`STH_borg_story.313`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_borg_story.314`](https://www.stnewhorizons.org/ai/events/STH_borg_story.314.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg_story.314`](https://www.stnewhorizons.org/ai/events/STH_borg_story.314.md)
- depth 1: [Flight of the Raven](https://www.stnewhorizons.org/ai/events/STH_borg_story.312.md) (`STH_borg_story.312`) <- **this event**
- depth 2: [Borg Tactical Update](https://www.stnewhorizons.org/ai/events/STH_borg_story.313.md) (`STH_borg_story.313`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
