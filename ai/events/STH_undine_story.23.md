# Undine Civil War

- **Type:** Event
- **ID:** `STH_undine_story.23`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.23](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.23)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** Undine Civil War (text key `STH_undine_story.23.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_undineThreat` ([image](https://www.stnewhorizons.org/pictures/undineThreat.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

A scism that was formed many years ago between two different idealogies, with both sides determined to be the master species within the Fluidic Realm. The Undine and Andine will finally settle their differences and only one side can be declared the victory.

As the ancient Undine saying goes, the weak shall perish.

## Trigger Conditions

The event can only fire if:

- Country flag *"undine_vanguard"* is set
- Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"andine_illuminatus"* is set
  - Remember this as target *"undine_rebels"*

## Options (1)

1. Let the war begin.

## Option 1 of 1: Let the war begin.

Button text key: `STH_undine_story.23.a`

### Effects

- Set country flag *"undine_civil_war"*
- **Declare War:**
  - **Target:** event_target:undine_rebels
  - Attacker War Goal: Wg Civil War Undine

### Flags set

`undine_civil_war`

## Triggered By (1)

Events that fire this event:

- [Incoming message](https://www.stnewhorizons.org/ai/events/STH_undine_story.22.md) (`STH_undine_story.22`) - via option 3 "Then it is war!"

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Ancient Undine Temple](https://www.stnewhorizons.org/ai/events/STH_undine_story.20.md) (`STH_undine_story.20`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Ancient Undine Temple](https://www.stnewhorizons.org/ai/events/STH_undine_story.20.md) (`STH_undine_story.20`)
- depth 1: [Under Attack!](https://www.stnewhorizons.org/ai/events/STH_undine_story.31.md) (`STH_undine_story.31`)
- depth 2: [`STH_undine_story.32`](https://www.stnewhorizons.org/ai/events/STH_undine_story.32.md)
- depth 2: [Incoming message](https://www.stnewhorizons.org/ai/events/STH_undine_story.22.md) (`STH_undine_story.22`)
- depth 3: [Andine homeworld located](https://www.stnewhorizons.org/ai/events/STH_undine_story.21.md) (`STH_undine_story.21`)
- depth 3: [Undine Civil War](https://www.stnewhorizons.org/ai/events/STH_undine_story.23.md) (`STH_undine_story.23`) <- **this event**
- depth 3: [No information found](https://www.stnewhorizons.org/ai/events/STH_undine_story.30.md) (`STH_undine_story.30`)

## Flags set by this event

`undine_civil_war`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
