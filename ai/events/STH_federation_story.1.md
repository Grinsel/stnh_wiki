# Unusual Activity

- **Type:** Event
- **ID:** `STH_federation_story.1`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Unusual Activity (text key `STH_federation_story.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_Augments1` ([image](https://www.stnewhorizons.org/pictures/augments1.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

For several weeks now, \[Root.GetName\] Security has been attempting to trace a series of illegal database hacks. The intrusions seem to have one thing in common, they all have targeted locations known to store classified historical information on the Eugenics Wars of the late twentieth century, where genetically augmented Humans nearly claimed total domination over the Earth.

Why someone would want to dig up the ghosts of the past remains unknown.

## Trigger Conditions

The event can only fire if:

- Are Story Events Allowed: **yes**
- **Not:** Global flag *"stnh_no_events_mode"* is set
- Enterprise Era: OR Franklin Era:
- Set variable *"enterprise_series_era_crisis"* = \[object Object\]
- **None of these:**
  - Country flag *"augments_crisis"* is set
  - Country flag *"enterprise_era_crisis_ongoing"* is set
- **Any one of:**
  - Country flag *"united_federation_of_planets"* is set AND Species class is **Humanoid**
  - Country flag *"united_earth"* is set
- **Count Controlled Ship:**
  - **Where:**
    - Ship size is **Research Station**
    - **None of the following:**
      - **The star system:**
        - Is the same as The root scope -> The capital planet -> The star system
  - Count: more than 1

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
check_variable = {
    which = enterprise_series_era_crisis
    value < 2
}
```

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"augments_crisis"*
- Set country flag *"enterprise_era_crisis_ongoing"* (3600 days)
- **Randomly choose one of:**
  - **75:**
    - Set variable *"enterprise_series_era_crisis"* = 2
  - **25:**
    - Set variable *"enterprise_series_era_crisis"* = 1
- **Pick a random owned ship:**
  - **Where:**
    - Ship size is **Research Station**
    - **None of the following:**
      - **The star system:**
        - Is the same as The root scope -> The capital planet -> The star system
  - Set ship flag *"augment_research_target_1"*
  - **The orbited body:**
    - Remember this globally as target *"augment_research_target_1"*
    - Set Carrier Flag: Augment Research Target 1
- **Pick a random owned ship:**
  - **Where:**
    - Ship size is **Research Station**
    - **None of the following:**
      - **The star system:**
        - Is the same as The root scope -> The capital planet -> The star system
    - **None of the following:**
      - **The orbited body:**
        - Is the same as Target "augment research target 1"
  - Set ship flag *"augment_research_target_2"*
  - **The orbited body:**
    - Remember this globally as target *"augment_research_target_2"*
    - Set Carrier Flag: Augment Research Target 2

## Options (1)

1. Worrying.

## Option 1 of 1: Worrying.

Button text key: `STH_federation_story.1.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_federation_story.2](https://www.stnewhorizons.org/ai/events/STH_federation_story.2.md) after 96 days (random delay up to 7 days)

### Triggers events

- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.2.md) (`STH_federation_story.2`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_decade_pulse_country`

## Triggers (1)

Events this event fires:

- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.2.md) (`STH_federation_story.2`) - from option 1

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Unusual Activity](https://www.stnewhorizons.org/ai/events/STH_federation_story.1.md) (`STH_federation_story.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Unusual Activity](https://www.stnewhorizons.org/ai/events/STH_federation_story.1.md) (`STH_federation_story.1`) <- **this event**
- depth 1: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.2.md) (`STH_federation_story.2`)
- depth 2: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.3.md) (`STH_federation_story.3`)
- depth 2: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.4.md) (`STH_federation_story.4`)
- depth 3: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.8.md) (`STH_federation_story.8`)
- depth 3: [`STH_federation_story.6`](https://www.stnewhorizons.org/ai/events/STH_federation_story.6.md)
- depth 4: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.10.md) (`STH_federation_story.10`)
- depth 4: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.9.md) (`STH_federation_story.9`)
- depth 4: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.7.md) (`STH_federation_story.7`)
- depth 5: [`STH_federation_story.12`](https://www.stnewhorizons.org/ai/events/STH_federation_story.12.md)
- depth 5: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.14.md) (`STH_federation_story.14`)
- depth 6: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.13.md) (`STH_federation_story.13`)
- depth 6: [`STH_augment.1`](https://www.stnewhorizons.org/ai/events/STH_augment.1.md)
- depth 6: [Incoming Intelligence](https://www.stnewhorizons.org/ai/events/STH_federation_story.16.md) (`STH_federation_story.16`)
- depth 6: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.17.md) (`STH_federation_story.17`)

## Flags set by this event

`augment_research_target_1`, `augment_research_target_2`, `augments_crisis`, `enterprise_era_crisis_ongoing`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
