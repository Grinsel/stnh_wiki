# Great Monetary Collapse

- **Type:** Event
- **ID:** `STH_ferengi_story.1002`
- **Listed in:** [Events > STH_ferengi_story](https://www.stnewhorizons.org/ai/events/groups/sth-ferengi-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_story&selectedEvent=STH_ferengi_story.1002](https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_story&selectedEvent=STH_ferengi_story.1002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_ferengi_story` (faction: ferengi, category: story, 15 events)
- **Title:** Great Monetary Collapse (text key `STH_ferengi_story.1002.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ferenginar` ([image](https://www.stnewhorizons.org/pictures/ferenginar.webp))
- **Source file:** `STH_ferengi_story_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

\[Root.GetRulerTitle\] \[Root.GetRulerName\]'s laissez-faire approach to the economic woe that looked set to befall \[Root.Capital.GetName\] has failed dramatically. The markets failed to calm themselves, and rampant inflation and currency devaluation burn like wildfires through the lush financial foliage of the \[Root.GetName\].

\[Root.GetRulerName\]'s mishandling of the economy has drawn sharp criticism and calls for a change of leadership gather strength.

**Condition** (this text is used if):

- **None of these:**
  - Has active modifier **Economic Intervention**
  - Has active modifier **Major Economic Intervention**

## Description variant 2 of 3

\[Root.GetRulerTitle\] \[Root.GetRulerName\]'s light touch approach to the economic woe that looked set to befall \[Root.Capital.GetName\] has failed dramatically. The markets failed to calm themselves, and rampant inflation and currency devaluation burn like wildfires through the lush financial foliage of the \[Root.GetName\].

\[Root.GetRulerName\]'s mishandling of the economy has drawn sharp criticism and calls for a change of leadership gather strength.

**Condition** (this text is used if):

- Has active modifier **Economic Intervention**

## Description variant 3 of 3

\[Root.GetRulerTitle\] \[Root.GetRulerName\]'s hands on approach to the economic woe that looked set to befall \[Root.Capital.GetName\] has failed dramatically. The markets failed to calm themselves, and rampant inflation and currency devaluation burn like wildfires through the lush financial foliage of the \[Root.GetName\].

\[Root.GetRulerName\]'s mishandling of the economy has drawn sharp criticism and calls for a change of leadership gather strength.

**Condition** (this text is used if):

- Has active modifier **Major Economic Intervention**

## Options (2)

1. Things can only get better...
2. \[Root.GetRulerTitle\] \[Root.GetRulerName\] must go.

## Option 1 of 2: Things can only get better...

Button text key: `STH_ferengi_story.1002.a`

### Effects

- Apply modifier **"Great Monetary Collapse"** for 3600 days

## Option 2 of 2: \[Root.GetRulerTitle\] \[Root.GetRulerName\] must go.

Button text key: `STH_ferengi_story.1002.b`

**Tooltip:** *\[Root.GetRulerTitle\] \[Root.GetRulerName\] is forced to resign.* (key `STH_ferengi_story.1002.b.tooltip`)

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 100

### Effects

- Medium Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **The leader:**
    - **Kill leader:**
      - Show Notification: **no**
- Apply modifier **"Great Monetary Collapse"** for 1800 days

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Is a normal country
      - Is Borg Empire: **no**
      - Has communications with The root scope
    - Trigger event [STH_ferengi_story.1003](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1003.md) after 7 days

## Triggered By (1)

Events that fire this event:

- [Market Troubles](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1000.md) (`STH_ferengi_story.1000`) - via option 1 "Let the market decide winners and losers.", option 2 "Target some small investments.", option 3 "Prepare a large investment package."

## Triggers (1)

Events this event fires:

- [Ferengi Great Monetary Collapse](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1003.md) (`STH_ferengi_story.1003`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Market Troubles](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1000.md) (`STH_ferengi_story.1000`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Market Troubles](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1000.md) (`STH_ferengi_story.1000`)
- depth 1: [Market Troubles Resolved](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1001.md) (`STH_ferengi_story.1001`)
- depth 1: [Great Monetary Collapse](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1002.md) (`STH_ferengi_story.1002`) <- **this event**
- depth 2: [Ferengi Great Monetary Collapse](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.1003.md) (`STH_ferengi_story.1003`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
