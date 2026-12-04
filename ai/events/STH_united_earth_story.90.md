# The Seleya

- **Type:** Event
- **ID:** `STH_united_earth_story.90`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.90](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.90)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** The Seleya (text key `STH_united_earth_story.90.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_expanseSeleya2` ([image](https://www.stnewhorizons.org/pictures/expanseSeleya2.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

Recently returned from the Delphic Expanse following its repairs by the \[From.GetName\] ship Enterprise, the captain of the VSS Seleya has requested permission to set course for \[From.Capital.GetName\] in order to help defend the planet against the Xindi.

While some question the logic of this, others believe solidifying the alliance with the \[From.GetName\] is of critical importance.

## Options (2)

1. Allow the Seleya to depart.
2. Order the Seleya to remain.

## Option 1 of 2: Allow the Seleya to depart.

Button text key: `STH_united_earth_story.90.a`

### Effects

- ***Behind the scenes:***
  - Spawn Hero Ship ENT VUL: **yes**
  - **The newly created fleet:**
    - **If the following is true:**
      - The source exists
    - **Then do:**
      - Transfer ownership to: The source
      - **Set Location:**
        - **Target:** from.capital_scope
        - +400 Distance
        - Angle:
    - **Otherwise:**
      - **Set Location:**
        - **Target:** root.capital_scope
        - +400 Distance
        - Angle:
  - **If the following is true:**
    - The source exists
  - **Then do:**
    - **The source:**
      - Trigger event [STH_united_earth_story.52](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.52.md) after 2 days

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.52.md) (`STH_united_earth_story.52`)

## Option 2 of 2: Order the Seleya to remain.

Button text key: `STH_united_earth_story.90.b`

### Effects

- ***Behind the scenes:***
  - Spawn Hero Ship ENT VUL: **yes**
  - **The newly created fleet:**
    - **Set Location:**
      - **Target:** root.capital_scope
      - +400 Distance
      - Angle:

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Triggers (1)

Events this event fires:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.52.md) (`STH_united_earth_story.52`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [The Seleya](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.90.md) (`STH_united_earth_story.90`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Seleya](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.90.md) (`STH_united_earth_story.90`) <- **this event**
- depth 1: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.52.md) (`STH_united_earth_story.52`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
