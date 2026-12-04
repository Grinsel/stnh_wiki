# STH_borg.1023

- **Type:** Event
- **ID:** `STH_borg.1023`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.1023](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.1023)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_mechanics_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"the_borg_collective"* is set
- Is AI-controlled
- Global flag *"sth_borg_cooldown_on"* is set
- Country flag *"stnh_borg_campaign_preparation"* is set
- Is at peace
- **None of these:**
  - Country flag *"wg_borg_assimilation_cooldown"* is set
  - Country flag *"borg_invasion_cooldown"* is set
- **Any one of:**
  - **All of:**
    - End Game Years Passed: at least 1
    - Used Naval Capacity Percent: at least 0.8
  - **All of:**
    - Mid Game Years Passed: at least 1
    - Used Naval Capacity Percent: at least 0.95

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove modifier **"Borg Assimilation Preparation"**
- Remove country flag *"stnh_borg_campaign_preparation"*
- Set country flag *"stnh_borg_campaign_launch"* (30 days)
- Trigger event [STH_borg_story.50](https://www.stnewhorizons.org/ai/events/STH_borg_story.50.md)

## Triggered By (1)

Events that fire this event:

- [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Assimilation Target Identified](https://www.stnewhorizons.org/ai/events/STH_borg_story.50.md) (`STH_borg_story.50`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 24 events linked by triggering. Chain start: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md)
- depth 1: [`STH_borg.1023`](https://www.stnewhorizons.org/ai/events/STH_borg.1023.md) <- **this event**

## Flags set by this event

`stnh_borg_campaign_launch`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
