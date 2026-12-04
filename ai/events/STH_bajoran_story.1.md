# The Orb of Prophecy

- **Type:** Event
- **ID:** `STH_bajoran_story.1`
- **Listed in:** [Events > STH_bajoran_story](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.1](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_story` (faction: bajoran, category: story, 44 events)
- **Title:** The Orb of Prophecy (text key `STH_bajoran_story.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_theOrbOfProphecy1` ([image](https://www.stnewhorizons.org/pictures/theOrbOfProphecy1.webp))
- **Source file:** `STH_bajoran_story_events.txt`

## Description

Incense drifted on the southern wind through the temple interior, spilling out to the walled Ranjens' garden. A dozen shaggy-haired Dakthara lay dozing in the sun until the pack-father raised its long ears to the sound of the coming footsteps.

'And you're sure it was a vision and not just a dream?' \[Root.GetRulerTitle\] \[Root.GetRulerName\] asked Ranjen Biral.

'Quite sure, yes. Their words were curiously arranged but they told me enough. There is an Orb we must find, the Orb of Prophecy. And we must start in the Denorios Belt.'

The \[Root.GetRulerTitle\] turned \[Root.Leader.GetHerHis\] gaze to the sky above.

'We'll need a ship...' the Ranjen said, absently.

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"stnh_no_events_mode"* is set
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 70
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 5
- Target "bajoran system" exists
- **Any one of:**
  - Country flag *"bajoran_republic"* is set
  - **All of:**
    - **None of the following:**
      - **For any country where:**
        - Country flag *"bajoran_republic"* is set
    - Species class is **Humanoid**

## Options (2)

1. We must find the Orb.
2. Just the folly of an old Ranjen.

## Option 1 of 2: We must find the Orb.

Button text key: `STH_bajoran_story.1.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_bajoran_story.2](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.2.md) after 28 days (random delay up to 7 days)
- **Begin event chain:**
  - Event Chain: Orb Of Prophecy Chain
  - **Target:** Root

### Triggers events

- [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.2.md) (`STH_bajoran_story.2`)

## Option 2 of 2: Just the folly of an old Ranjen.

Button text key: `STH_bajoran_story.1.b`

### Effects

- Medium Fixed Influence Reward: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_random_pulse_country`

## Triggers (1)

Events this event fires:

- [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.2.md) (`STH_bajoran_story.2`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1.md) (`STH_bajoran_story.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1.md) (`STH_bajoran_story.1`) <- **this event**
- depth 1: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.2.md) (`STH_bajoran_story.2`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `orb_of_prophecy_chain`

- **Title:** none in the data
- **Counters:** `orb_of_prophecy_clues` (goal 5)
- **Picture:** `sth_GFX_evt_theOrbOfProphecy1`
- **Source file:** `STH_bajoran_event_chains.txt`
- **Other events referring to it (6):** [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.3.md) (`STH_bajoran_story.3`), [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.5.md) (`STH_bajoran_story.5`), [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.7.md) (`STH_bajoran_story.7`), [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.9.md) (`STH_bajoran_story.9`), [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.11.md) (`STH_bajoran_story.11`), [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.12.md) (`STH_bajoran_story.12`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
