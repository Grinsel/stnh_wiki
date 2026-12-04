# Monastery on P'Jem

- **Type:** Event
- **ID:** `STH_vulcan_story.51`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.51](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.51)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Monastery on P'Jem (text key `STH_vulcan_story.51.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_pJem` ([image](https://www.stnewhorizons.org/pictures/pJem.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description

Our strike team has infiltrated the \[From.GetSpeciesName\]'s covert subspace listening post on \[FromFrom.GetName\]. While casualties were not intended, several \[From.GetSpeciesName\] monks were killed in the process as they attempted to prevent the strike team from searching the monastery grounds.

With evidence of the \[From.GetSpeciesName\]'s subterfuge, the wider quadrant will surely be questioning the trustworthiness of the \[From.GetName\].

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"pjem_exposed"* is set
- **None of the following:**
  - **For any country where:**
    - **For any subject where:**
      - Country flag *"andorian_empire"* is set
    - **For any subject where:**
      - Country flag *"vulcan_high_command"* is set
- **For any country where:**
  - Country flag *"vulcan_high_command"* is set
  - **For any owned planet where:**
    - Has Carrier Flag: Pjem Planet

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"pjem_exposed"*

## Options (1)

1. Excellent!

## Option 1 of 1: Excellent!

Button text key: `STH_vulcan_story.51.a`

### Effects

- **The source's source:**
  - Remove modifier **"Covert Subspace Listening Post"**
- **The source:**
  - Large Fixed Influence Reward: **yes**
- Large Fixed Influence Reward: **yes**
- ***Behind the scenes:***
  - **The source:**
    - **Every Relation:**
      - **Where:**
        - Is a normal country
        - **None of these:**
          - Is the same as The root scope
          - Is the same as The root scope -> The source
      - Trigger event [STH_vulcan_story.52](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.52.md) after 7 days (random delay up to 3 days)
    - Trigger event [STH_vulcan_story.52](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.52.md) after 7 days (random delay up to 3 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.52.md) (`STH_vulcan_story.52`)

## Triggered By (1)

Events that fire this event:

- [`STH_vulcan_story.50`](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.50.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.52.md) (`STH_vulcan_story.52`) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Rumours from \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.10.md) (`STH_vulcan_story.10`); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Rumours from \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.10.md) (`STH_vulcan_story.10`)
- depth 1: [Shadows of P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.11.md) (`STH_vulcan_story.11`)
- depth 2: [Shadows of P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.20.md) (`STH_vulcan_story.20`)
- depth 3: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.30.md) (`STH_vulcan_story.30`)
- depth 3: [`STH_vulcan_story.50`](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.50.md)
- depth 4: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.51.md) (`STH_vulcan_story.51`) <- **this event**
- depth 5: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.52.md) (`STH_vulcan_story.52`)

## Flags set by this event

`pjem_exposed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
