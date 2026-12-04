# STH_borg.1022

- **Type:** Event
- **ID:** `STH_borg.1022`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.1022](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.1022)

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
- Is at peace
- **None of these:**
  - Country flag *"wg_borg_assimilation_cooldown"* is set
  - Country flag *"borg_invasion_cooldown"* is set
  - Country flag *"stnh_borg_campaign_preparation"* is set
- **Any one of:**
  - **All of:**
    - End Game Years Passed: at least 1
    - Used Naval Capacity Percent: at least 0.8
  - **All of:**
    - Mid Game Years Passed: at least 1
    - Used Naval Capacity Percent: at least 0.95
- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: more than 200
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: more than 63

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"stnh_borg_campaign_preparation"* (720 days)
- Apply modifier **"Borg Assimilation Preparation"** for 720 days
- Trigger event [STH_borg.1023](https://www.stnewhorizons.org/ai/events/STH_borg.1023.md) after 540 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [`STH_borg.1023`](https://www.stnewhorizons.org/ai/events/STH_borg.1023.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 24 events linked by triggering. Chain start: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md) <- **this event**
- depth 1: [`STH_borg.1023`](https://www.stnewhorizons.org/ai/events/STH_borg.1023.md)
- depth 2: [Assimilation Target Identified](https://www.stnewhorizons.org/ai/events/STH_borg_story.50.md) (`STH_borg_story.50`)
- depth 3: [Borg Threat](https://www.stnewhorizons.org/ai/events/STH_borg.1024.md) (`STH_borg.1024`)
- depth 3: [`STH_borg_story.51`](https://www.stnewhorizons.org/ai/events/STH_borg_story.51.md)
- depth 4: [Construct Assimilation Cube](https://www.stnewhorizons.org/ai/events/STH_borg_story.52.md) (`STH_borg_story.52`)
- depth 5: [Assimilation Cube Ready](https://www.stnewhorizons.org/ai/events/STH_borg_story.56.md) (`STH_borg_story.56`)
- depth 6: [Activity Near \[borg_target_invasion.GetName\] Border](https://www.stnewhorizons.org/ai/events/STH_borg_story.116.md) (`STH_borg_story.116`)
- depth 6: [Invasion Imminent](https://www.stnewhorizons.org/ai/events/STH_borg_story.117.md) (`STH_borg_story.117`)
- depth 7: [\[borg_target_invasion.GetName\] Defense Perimeter Breached](https://www.stnewhorizons.org/ai/events/STH_borg_story.53.md) (`STH_borg_story.53`)
- depth 8: [`STH_borg_story.115`](https://www.stnewhorizons.org/ai/events/STH_borg_story.115.md)
- depth 8: [Borg Cube on Direct Course for \[Root.capital_scope.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.57.md) (`STH_borg_story.57`)
- depth 9: [Borg Attacking \[borg_planet_target.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.58.md) (`STH_borg_story.58`)
- depth 3: [`STH_fix.4`](https://www.stnewhorizons.org/ai/events/STH_fix.4.md)
- depth 3: [Let Sleeping Borg Lie](https://www.stnewhorizons.org/ai/events/STH_prodigy.83.md) (`STH_prodigy.83`)
- depth 3: [Let Sleeping Borg Lie](https://www.stnewhorizons.org/ai/events/STH_prodigy.84.md) (`STH_prodigy.84`)
- depth 3: [Let Sleeping Borg Lie](https://www.stnewhorizons.org/ai/events/STH_prodigy.87.md) (`STH_prodigy.87`)
- depth 7: [Cube Confrontation](https://www.stnewhorizons.org/ai/events/STH_borg_story.121.md) (`STH_borg_story.121`)
- depth 8: [`STH_fix.5`](https://www.stnewhorizons.org/ai/events/STH_fix.5.md)
- depth 8: [Leader Assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.6301.md) (`STH_borg.6301`)
- depth 8: [Locutus Acquired](https://www.stnewhorizons.org/ai/events/STH_borg_story.122.md) (`STH_borg_story.122`)
- depth 9: [`STH_borg_story.119`](https://www.stnewhorizons.org/ai/events/STH_borg_story.119.md)
- depth 9: [Leader Assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.6300.md) (`STH_borg.6300`)
- depth 10: [Report from \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.120.md) (`STH_borg_story.120`)

## Flags set by this event

`stnh_borg_campaign_preparation`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
