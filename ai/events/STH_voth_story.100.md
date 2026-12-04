# STH_voth_story.100

- **Type:** Event
- **ID:** `STH_voth_story.100`
- **Listed in:** [Events > STH_voth_story](https://www.stnewhorizons.org/ai/events/groups/sth-voth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_voth_story&selectedEvent=STH_voth_story.100](https://www.stnewhorizons.org/events.html?namespace=STH_voth_story&selectedEvent=STH_voth_story.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_voth_story` (faction: generic, category: story, 4 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_voth_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Country flag *"voth_theocracy"* is set
- **Not:** Has origin **The Great Journey**
- **Not:** Country flag *"voth_doctrinal_crisis_started"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Has Established Contact: Event Target:United Earth OR Has Established Contact: Event Target:Terran Empire OR Has Established Contact: Event Target:United Federation Of Planets
- **Then do:**
  - **Random First Contact:**
    - **Where:**
      - **Any one of:**
        - **Contact Country:**
          - Country flag *"united_earth"* is set
        - **Contact Country:**
          - Country flag *"terran_empire"* is set
        - **Contact Country:**
          - Country flag *"united_federation_of_planets"* is set
    - Finish First Contact: **yes**
  - Set country flag *"voth_doctrinal_crisis_started"*
  - Trigger event [STH_voth_story.1](https://www.stnewhorizons.org/ai/events/STH_voth_story.1.md) after 10 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [Doctrinal Crisis](https://www.stnewhorizons.org/ai/events/STH_voth_story.1.md) (`STH_voth_story.1`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_voth_story.100`](https://www.stnewhorizons.org/ai/events/STH_voth_story.100.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_voth_story.100`](https://www.stnewhorizons.org/ai/events/STH_voth_story.100.md) <- **this event**
- depth 1: [Doctrinal Crisis](https://www.stnewhorizons.org/ai/events/STH_voth_story.1.md) (`STH_voth_story.1`)
- depth 2: [Clerical Edict](https://www.stnewhorizons.org/ai/events/STH_voth_story.2.md) (`STH_voth_story.2`)
- depth 3: [Exodus of the Enlightened](https://www.stnewhorizons.org/ai/events/STH_voth_story.3.md) (`STH_voth_story.3`)

## Flags set by this event

`voth_doctrinal_crisis_started`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
