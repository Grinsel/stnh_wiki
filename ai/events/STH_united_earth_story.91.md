# The Kumari

- **Type:** Event
- **ID:** `STH_united_earth_story.91`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.91](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.91)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** The Kumari (text key `STH_united_earth_story.91.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_expanseKumari2` ([image](https://www.stnewhorizons.org/pictures/expanseKumari2.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

Recently returned from the Delphic Expanse following its encounter with the \[From.GetName\] ship Enterprise, the captain of the IGS Kumari has requested permission to set course for \[From.Capital.GetName\] in order to help defend the planet against the Xindi.

While some question the tactical viability of this, others believe solidifying the alliance with the \[From.GetName\] is of critical importance.

## Options (2)

1. Allow the Seleya to depart.
2. Order the Seleya to remain.

## Option 1 of 2: Allow the Seleya to depart.

Button text key: `STH_united_earth_story.90.a`

### Effects

- ***Behind the scenes:***
  - Spawn Hero Ship ENT ADR: **yes**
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
      - Trigger event [STH_united_earth_story.53](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.53.md) after 2 days

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.53.md) (`STH_united_earth_story.53`)

## Option 2 of 2: Order the Seleya to remain.

Button text key: `STH_united_earth_story.90.b`

### Effects

- ***Behind the scenes:***
  - Spawn Hero Ship ENT ADR: **yes**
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

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.53.md) (`STH_united_earth_story.53`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [The Kumari](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.91.md) (`STH_united_earth_story.91`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Kumari](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.91.md) (`STH_united_earth_story.91`) <- **this event**
- depth 1: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.53.md) (`STH_united_earth_story.53`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
