# Market Troubles

- **Type:** Event
- **ID:** `STH_ferengi_story.1000`
- **Listed in:** [Events > STH_ferengi_story](https://www.stnewhorizons.org/ai/events/groups/sth-ferengi-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_story&selectedEvent=STH_ferengi_story.1000](https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_story&selectedEvent=STH_ferengi_story.1000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_ferengi_story` (faction: ferengi, category: story, 15 events)
- **Title:** Market Troubles (text key `STH_ferengi_story.1000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_ferenginar` ([image](https://www.stnewhorizons.org/pictures/ferenginar.webp))
- **Source file:** `STH_ferengi_story_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The introduction of a new flavour of Slug-o-Cola took \[Root.Capital.GetName\] by storm, leading to profit warnings and mass redundancies from market competitors such as Eelwasser and Beetlebrau.

Analysts failed to predict the knock on effects the sudden surge in unemployment would have, exacerbated by the class diversity of the cross-section of the population employed in the beverage industry.

\[Root.GetRulerTitle\] \[Root.GetRulerName\]'s guidance is sought to calm the financial storms that have emerged.

## Description variant 2 of 3

The introduction of a new variety of beetle snuff from manufacturer Snepp and Son took \[Root.Capital.GetName\] by storm, leading to profit warnings and mass redundancies from market competitors such as Honest Brogg's and Rainy Meadow.

Analysts failed to predict the knock on effects the sudden surge in unemployment would have, exacerbated by the class diversity of the cross-section of the population employed in the beetle snuff industry.

\[Root.GetRulerTitle\] \[Root.GetRulerName\]'s guidance is sought to calm the financial storms that have emerged.

## Description variant 3 of 3

The introduction of a new affordable yet fashionable line of headdresses from tailors Bok, Brok and Brek took \[Root.Capital.GetName\] by storm, leading to profit warnings and mass redundancies from market competitors such as Mal Family and Lobe Candy Company.

Analysts failed to predict the knock on effects the sudden surge in unemployment would have, exacerbated by the class diversity of the cross-section of the population employed in the clothing industry.

\[Root.GetRulerTitle\] \[Root.GetRulerName\]'s guidance is sought to calm the financial storms that have emerged.

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 100
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 55
- Country flag *"ferengi_alliance"* is set

## Options (3)

1. Let the market decide winners and losers.
2. Target some small investments.
3. Prepare a large investment package.

## Option 1 of 3: Let the market decide winners and losers.

Button text key: `STH_ferengi_story.1000.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **25:**
      - Trigger event [STH_ferengi_story.1001](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1001.md) after 360 days (random delay up to 60 days)
    - **75:**
      - Trigger event [STH_ferengi_story.1002](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1002.md) after 360 days (random delay up to 60 days)

### Triggers events

- [Market Troubles Resolved](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1001.md) (`STH_ferengi_story.1001`)
- [Great Monetary Collapse](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1002.md) (`STH_ferengi_story.1002`)

## Option 2 of 3: Target some small investments.

Button text key: `STH_ferengi_story.1000.b`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 200
- Has Minerals: Amount: at least 100

### Effects

- Gain Energy Credits -200, Minerals -100
- Apply modifier **"Economic Intervention"** for 720 days
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_ferengi_story.1001](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1001.md) after 360 days (random delay up to 60 days)
    - **50:**
      - Trigger event [STH_ferengi_story.1002](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1002.md) after 360 days (random delay up to 60 days)

### Triggers events

- [Market Troubles Resolved](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1001.md) (`STH_ferengi_story.1001`)
- [Great Monetary Collapse](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1002.md) (`STH_ferengi_story.1002`)

## Option 3 of 3: Prepare a large investment package.

Button text key: `STH_ferengi_story.1000.c`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 400
- Has Minerals: Amount: at least 200

### Effects

- Gain Energy Credits -400, Minerals -200
- Apply modifier **"Major Economic Intervention"** for 720 days
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **75:**
      - Trigger event [STH_ferengi_story.1001](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1001.md) after 360 days (random delay up to 60 days)
    - **25:**
      - Trigger event [STH_ferengi_story.1002](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1002.md) after 360 days (random delay up to 60 days)

### Triggers events

- [Market Troubles Resolved](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1001.md) (`STH_ferengi_story.1001`)
- [Great Monetary Collapse](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1002.md) (`STH_ferengi_story.1002`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggers (2)

Events this event fires:

- [Market Troubles Resolved](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1001.md) (`STH_ferengi_story.1001`) - from option 1, option 2, option 3
- [Great Monetary Collapse](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1002.md) (`STH_ferengi_story.1002`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Market Troubles](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1000.md) (`STH_ferengi_story.1000`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Market Troubles](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1000.md) (`STH_ferengi_story.1000`) <- **this event**
- depth 1: [Market Troubles Resolved](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1001.md) (`STH_ferengi_story.1001`)
- depth 1: [Great Monetary Collapse](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1002.md) (`STH_ferengi_story.1002`)
- depth 2: [Ferengi Great Monetary Collapse](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1003.md) (`STH_ferengi_story.1003`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
