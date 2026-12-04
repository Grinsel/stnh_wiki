# The Expanse

- **Type:** Event
- **ID:** `STH_united_earth_story.47`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.47](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.47)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** The Expanse (text key `STH_united_earth_story.47.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_expanseDegra4` ([image](https://www.stnewhorizons.org/pictures/expanseDegra4.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

Captain \[xindi_probe_leader.GetName\] spends the next few days attempting to convince Degra of the innocence of the \[Root.GetName\], that \[Root.Capital.GetName\] does not intend to destroy the Xindi.

Initially the conversations loop back to the same point of disbelief, but after promising to free Degra and his crew regardless, the Xindi-Primate starts to doubt his convictions. It doesn't take long after that to convince Degra to at least let \[xindi_probe_leader.GetName\] present \[Root.Capital.GetName\]'s case.

Providing a set of coordinates, Degra requests the Enterprise arrive at the system within 30 days so \[xindi_probe_leader.GetName\] can speak before the Xindi Council.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"expanseDegraPersuaded"*

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_united_earth_story.47.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - Trigger event [STH_united_earth_story.49](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.49.md) after 30 days (random delay up to 5 days)
    - **10:**
      - **Modifier:**
        - `factor = 100`
        - Canon Mode Activated: **yes**
      - Trigger event [STH_united_earth_story.70](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.70.md) after 30 days (random delay up to 5 days)

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.49.md) (`STH_united_earth_story.49`)
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.70.md) (`STH_united_earth_story.70`)

## Triggered By (1)

Events that fire this event:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.43.md) (`STH_united_earth_story.43`) - via option 3 "Free Degra as a symbol of goodwill."

## Triggers (2)

Events this event fires:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.49.md) (`STH_united_earth_story.49`) - from option 1
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.70.md) (`STH_united_earth_story.70`) - from option 1

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md); this event is at depth 13.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md)
- depth 1: [Alien Probe](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.14.md) (`STH_united_earth_story.14`)
- depth 2: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.15.md) (`STH_united_earth_story.15`)
- depth 3: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.16.md) (`STH_united_earth_story.16`)
- depth 4: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.17.md) (`STH_united_earth_story.17`)
- depth 5: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.30.md) (`STH_united_earth_story.30`)
- depth 6: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.31.md) (`STH_united_earth_story.31`)
- depth 7: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.32.md) (`STH_united_earth_story.32`)
- depth 8: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.35.md) (`STH_united_earth_story.35`)
- depth 9: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.36.md) (`STH_united_earth_story.36`)
- depth 10: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.39.md) (`STH_united_earth_story.39`)
- depth 11: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.40.md) (`STH_united_earth_story.40`)
- depth 12: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.43.md) (`STH_united_earth_story.43`)
- depth 13: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.47.md) (`STH_united_earth_story.47`) <- **this event**

## Flags set by this event

`expanseDegraPersuaded`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
