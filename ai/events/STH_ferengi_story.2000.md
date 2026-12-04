# Global Tongo Championship

- **Type:** Event
- **ID:** `STH_ferengi_story.2000`
- **Listed in:** [Events > STH_ferengi_story](https://www.stnewhorizons.org/ai/events/groups/sth-ferengi-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_story&selectedEvent=STH_ferengi_story.2000](https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_story&selectedEvent=STH_ferengi_story.2000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_ferengi_story` (faction: ferengi, category: story, 15 events)
- **Title:** Global Tongo Championship (text key `STH_ferengi_story.2000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ferengiTongo` ([image](https://www.stnewhorizons.org/pictures/ferengiTongo.webp))
- **Source file:** `STH_ferengi_story_events.txt`

## Description

The annual Global Tongo Championship is scheduled to begin on \[Root.Capital.GetName\] shortly, where players from across the \[Root.GetName\] will compete to win a substantial prize in latinum.

\[Root.GetRulerTitle\] \[Root.GetRulerName\] is guaranteed a seat in the Golden Masters Division. Victory would secure \[Root.GetRulerName\]'s position with the FCA, while proving very profitable.

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 180
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 55
- Species class is **Humanoid**
- Misogynist: **yes**
- The leader exists
- **The leader:**
  - **Not:** Leader flag *"equal_rights_tongo_chain"* is set
- **Not:** Country flag *"equal_rights_tongo_chain"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create Saved Leader:**
  - Key: Ferengi Female Rights Leader
  - Creator: Root
  - Name:
  - Class: Official
  - Gender: Female
  - +5 Skill
  - Species: Owner Species
  - **Effect:**
    - Remember this globally as target *"ferengi_female_rights_leader"*

## Options (2)

1. Enter the championship.
2. There are more pressing matters.

## Option 1 of 2: Enter the championship.

Button text key: `STH_ferengi_story.2000.a`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: more than 99

### Effects

- Small Fixed Energy Cost: **yes**
- ***Behind the scenes:***
  - Trigger event [STH_ferengi_story.2001](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2001.md) after 28 days
  - **The leader:**
    - Set leader flag *"equal_rights_tongo_chain"*
  - Set country flag *"equal_rights_tongo_chain"* (7200 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2001.md) (`STH_ferengi_story.2001`)

### Flags set

`equal_rights_tongo_chain`

## Option 2 of 2: There are more pressing matters.

Button text key: `STH_ferengi_story.2000.b`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

## Triggers (1)

Events this event fires:

- [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2001.md) (`STH_ferengi_story.2001`) - from option 1

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2000.md) (`STH_ferengi_story.2000`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2000.md) (`STH_ferengi_story.2000`) <- **this event**
- depth 1: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2001.md) (`STH_ferengi_story.2001`)
- depth 2: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2005.md) (`STH_ferengi_story.2005`)
- depth 2: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2006.md) (`STH_ferengi_story.2006`)
- depth 2: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2010.md) (`STH_ferengi_story.2010`)
- depth 2: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2011.md) (`STH_ferengi_story.2011`)
- depth 3: [Global Tongo Championship](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2012.md) (`STH_ferengi_story.2012`)
- depth 4: [Females and Profits](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2013.md) (`STH_ferengi_story.2013`)
- depth 5: [Females and Profits](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2014.md) (`STH_ferengi_story.2014`)
- depth 6: [Females and Profits](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2015.md) (`STH_ferengi_story.2015`)
- depth 7: [Females and Profits](https://www.stnewhorizons.org/ai/events/STH_ferengi_story.2016.md) (`STH_ferengi_story.2016`)

## Flags set by this event

`equal_rights_tongo_chain`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
