# Tensions in the DMZ

- **Type:** Event
- **ID:** `STH_maquis_dmz_story.2`
- **Listed in:** [Events > STH_maquis_dmz_story](https://www.stnewhorizons.org/ai/events/groups/sth-maquis-dmz-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_maquis_dmz_story&selectedEvent=STH_maquis_dmz_story.2](https://www.stnewhorizons.org/events.html?namespace=STH_maquis_dmz_story&selectedEvent=STH_maquis_dmz_story.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_maquis_dmz_story` (faction: generic, category: story, 17 events)
- **Title:** Tensions in the DMZ (text key `STH_maquis_dmz_story.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starMap` ([image](https://www.stnewhorizons.org/pictures/starMap.webp))
- **Source file:** `STH_maquis_dmz_story_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Tensions in the Federation-Cardassian DMZ have begun to escalate following demonstrations between our settlers on \[FromFromFrom.GetName\] and \[From.GetSpeciesName\] colonists on \[FromFrom.GetName\].

Many on \[Root.Capital.GetName\] see the \[FromFromFromFrom.GetName\] as an admission of weakness before the \[From.GetName\], and urge \[Root.GetRulerTitle\] \[Root.GetRulerName\] to do more to assert \[Root.GetSpeciesName\] authority in the region.

**Condition** (this text is used if):

- **The source (4th level):**
  - Set variable *"nzTensionDMZ"* = \[object Object\]
  - Set variable *"nzTensionDMZ"* = \[object Object\]

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
fromfromfromfrom = {
    check_variable = {
        which = nzTensionDMZ
        value > 0
    }
    check_variable = {
        which = nzTensionDMZ
        value < 21
    }
}
```

## Description variant 2 of 3

Tensions in the \[FromFromFromFrom.GetName\] have increased dramatically following violent clashes between our settlers on \[FromFromFrom.GetName\] and \[From.GetSpeciesName\] colonists on \[FromFrom.GetName\].

Outrageously, \[From.GetSpeciesName\] terrorists have begun attacking defensive installations on \[FromFromFrom.GetName\].

Many on \[Root.Capital.GetName\] see the \[FromFromFromFrom.GetName\] as an admission of weakness before the \[From.GetName\], and urge \[Root.GetRulerTitle\] \[Root.GetRulerName\] to do more to assert \[Root.GetSpeciesName\] authority in the region.

**Condition** (this text is used if):

- **The source (4th level):**
  - Set variable *"nzTensionDMZ"* = \[object Object\]
  - Set variable *"nzTensionDMZ"* = \[object Object\]

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
fromfromfromfrom = {
    check_variable = {
        which = nzTensionDMZ
        value > 0
    }
    check_variable = {
        which = nzTensionDMZ
        value < 41
    }
}
```

## Description variant 3 of 3

Tensions in the \[FromFromFromFrom.GetName\] have increased dramatically following violent clashes between our settlers on \[FromFromFrom.GetName\] and \[From.GetSpeciesName\] colonists on \[FromFrom.GetName\].

In a display of pure cowardice, \[From.GetSpeciesName\] terrorists have 'arrested' several retired military officers performing charity work on \[FromFromFrom.GetName\].

Many on \[Root.Capital.GetName\] see the \[FromFromFromFrom.GetName\] as an admission of weakness before the \[From.GetName\], and urge \[Root.GetRulerTitle\] \[Root.GetRulerName\] to do more to assert \[Root.GetSpeciesName\] authority in the region.

**Condition** (this text is used if):

- **The source (4th level):**
  - Set variable *"nzTensionDMZ"* = \[object Object\]

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
fromfromfromfrom = {
    check_variable = {
        which = nzTensionDMZ
        value > 40
    }
}
```

## Trigger Conditions

The event can only fire if:

- The source (4th level) exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **The source (4th level):**
    - Set variable *"nzTensionDMZ"* = 10

## Options (4)

1. Offer military support.
2. Offer political support.
3. Condemn the acts of violence.
4. Do not respond.

## Option 1 of 4: Offer military support.

Button text key: `STH_maquis_dmz_story.2.a`

### Requires

The option can only be picked if:

- Has Minerals: Amount: at least 200

### Effects

- Medium Fixed Minerals Cost: **yes**
- ***Behind the scenes:***
  - **The source (4th level):**
    - Medium Fixed Minerals Reward: **yes**
    - Set variable *"nzTensionDMZ"* = 10
  - **Randomly choose one of:**
    - **10:**
      - **The source:**
        - Trigger event [STH_maquis_dmz_story.10](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.10.md) after 28 days (random delay up to 7 days)
    - **10:**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [Tension in the DMZ Continues](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.10.md) (`STH_maquis_dmz_story.10`)

## Option 2 of 4: Offer political support.

Button text key: `STH_maquis_dmz_story.2.b`

### Effects

- Small Fixed Influence Reward: **yes**
- ***Behind the scenes:***
  - **The source (4th level):**
    - Set variable *"nzTensionDMZ"* = 5
  - **Randomly choose one of:**
    - **10:**
      - **The source:**
        - Trigger event [STH_maquis_dmz_story.11](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.11.md) after 14 days (random delay up to 4 days)
    - **10:**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [Tension in the DMZ Continues](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.11.md) (`STH_maquis_dmz_story.11`)

## Option 3 of 4: Condemn the acts of violence.

Button text key: `STH_maquis_dmz_story.2.c`

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 25

### Effects

- Tiny Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **The source (4th level):**
    - Small Fixed Influence Reward: **yes**
    - Set variable *"nzTensionDMZ"* = -25
  - **The source:**
    - Trigger event [STH_maquis_dmz_story.12](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.12.md) after 7 days (random delay up to 2 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Triggers events

- [Tension in the DMZ Continues](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.12.md) (`STH_maquis_dmz_story.12`)

## Option 4 of 4: Do not respond.

Button text key: `STH_maquis_dmz_story.2.d`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

## Triggered By (1)

Events that fire this event:

- [`STH_maquis_dmz_story.1`](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.1.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [Tension in the DMZ Continues](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.10.md) (`STH_maquis_dmz_story.10`) - from option 1
- [Tension in the DMZ Continues](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.11.md) (`STH_maquis_dmz_story.11`) - from option 2
- [Tension in the DMZ Continues](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.12.md) (`STH_maquis_dmz_story.12`) - from option 3

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [`STH_maquis_dmz_story.1`](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.1.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_maquis_dmz_story.1`](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.1.md)
- depth 1: [Tensions in the DMZ](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.2.md) (`STH_maquis_dmz_story.2`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
