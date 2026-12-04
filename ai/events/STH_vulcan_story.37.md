# Monastery on P'Jem

- **Type:** Event
- **ID:** `STH_vulcan_story.37`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.37](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.37)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Monastery on P'Jem (text key `STH_vulcan_story.37.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_pJem` ([image](https://www.stnewhorizons.org/pictures/pJem.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description

\[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\]'s attempt to rescue the \[From.GetSpeciesName\] monks has succeeded as the away team quickly overpower the attackers.

Damage to several monastery walls reveals a number of hidden spaces leading to a vast underground chamber. Inside, the subspace listening post the Andorians claimed was being used against them.

Faced with the knowledge that the \[From.GetName\] had subverted one of their own holy sites for covert surveillance, \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] mulls \[Root.Leader.GetHerHis\] options on how to respond.

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"pjem_exposed"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"pjem_strike_stopped"*
- **The fleet:**
  - Set Event Locked: **no**

## Options (2)

1. Expose the listening post.
2. Keep the listening post secret.

## Option 1 of 2: Expose the listening post.

Button text key: `STH_vulcan_story.37.a`

### Effects

- **The owner:**
  - Large Political Bundle: **yes**
- ***Behind the scenes:***
  - **The owner:**
    - Remove country flag *"pjem_visit_in_progress"*
    - Establish Communications: Root.Fromfrom
  - Set global flag *"pjem_exposed"*
  - **The source:**
    - Trigger event [STH_vulcan_story.39](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.39.md) after 3 days
    - Apply opinion modifier *"opinion_cunning_species"* towards ROOT -> The owner
  - **The source's source:**
    - Trigger event [STH_vulcan_story.39](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.39.md) after 3 days
  - **For every country:**
    - **Where:**
      - **For any relation where:**
        - Country flag *"andorian_empire"* is set
      - **For any relation where:**
        - Country flag *"vulcan_high_command"* is set
      - **For any relation where:**
        - Is the same as The root scope -> The owner
    - Trigger event [STH_vulcan_story.39](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.39.md) after 3 days
  - **The owner:**
    - Trigger event [STH_vulcan_story.39](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.39.md) after 3 days

### Triggers events

- [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.39.md) (`STH_vulcan_story.39`)

### Flags set

`pjem_exposed`

## Option 2 of 2: Keep the listening post secret.

Button text key: `STH_vulcan_story.37.b`

### Effects

- **The owner:**
  - Gain Influence +50, Unity +100
- ***Behind the scenes:***
  - **The owner:**
    - Remove country flag *"pjem_visit_in_progress"*
    - Establish Communications: Root.Fromfrom
  - **The source:**
    - Trigger event [STH_vulcan_story.40](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.40.md) after 3 days
  - **The source's source:**
    - Trigger event [STH_vulcan_story.40](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.40.md) after 3 days
  - **For every country:**
    - **Where:**
      - **For any relation where:**
        - Country flag *"andorian_empire"* is set
      - **For any relation where:**
        - Country flag *"vulcan_high_command"* is set
      - **For any relation where:**
        - Is the same as The root scope -> The owner
    - Trigger event [STH_vulcan_story.40](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.40.md) after 3 days
  - **The owner:**
    - Trigger event [STH_vulcan_story.40](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.40.md) after 3 days

### Triggers events

- [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.40.md) (`STH_vulcan_story.40`)

## Triggered By (1)

Events that fire this event:

- [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.33.md) (`STH_vulcan_story.33`) - via option 1 "Attempt a rescue."

## Triggers (2)

Events this event fires:

- [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.39.md) (`STH_vulcan_story.39`) - from option 1
- [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.40.md) (`STH_vulcan_story.40`) - from option 2

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.31.md) (`STH_vulcan_story.31`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.31.md) (`STH_vulcan_story.31`)
- depth 1: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.32.md) (`STH_vulcan_story.32`)
- depth 1: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.33.md) (`STH_vulcan_story.33`)
- depth 2: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.34.md) (`STH_vulcan_story.34`)
- depth 2: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.36.md) (`STH_vulcan_story.36`)
- depth 2: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.37.md) (`STH_vulcan_story.37`) <- **this event**
- depth 3: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.35.md) (`STH_vulcan_story.35`)
- depth 3: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.38.md) (`STH_vulcan_story.38`)
- depth 3: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.39.md) (`STH_vulcan_story.39`)
- depth 3: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.40.md) (`STH_vulcan_story.40`)

## Flags set by this event

`pjem_exposed`, `pjem_strike_stopped`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
