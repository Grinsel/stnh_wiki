# \[FromFromFromFrom.GetName\]

- **Type:** Event
- **ID:** `STH_maquis_dmz_story.3`
- **Listed in:** [Events > STH_maquis_dmz_story](https://www.stnewhorizons.org/ai/events/groups/sth-maquis-dmz-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_maquis_dmz_story&selectedEvent=STH_maquis_dmz_story.3](https://www.stnewhorizons.org/events.html?namespace=STH_maquis_dmz_story&selectedEvent=STH_maquis_dmz_story.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_maquis_dmz_story` (faction: generic, category: story, 17 events)
- **Title:** \[FromFromFromFrom.GetName\] (text key `STH_maquis_story.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starMap` ([image](https://www.stnewhorizons.org/pictures/starMap.webp))
- **Source file:** `STH_maquis_dmz_story_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Tensions in the \[FromFromFromFrom.GetName\] have begun to escalate following demonstrations between colonists on \[FromFromFrom.GetName\] and \[From.GetSpeciesName\] settlers on \[FromFrom.GetName\].

Maintaining the \[FromFromFromFrom.GetName\] is of prime importance to the \[Root.GetName\] to ensure peace with the \[From.GetName\].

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

Tensions in the \[FromFromFromFrom.GetName\] have begun to escalate following violent clashes between colonists on \[FromFromFrom.GetName\] and \[From.GetSpeciesName\] settlers on \[FromFrom.GetName\].

Maintaining the \[FromFromFromFrom.GetName\] is of prime importance to the \[Root.GetName\] to ensure peace with the \[From.GetName\], but many citizens have questioned whether the \[Root.GetName\] should do more to protect its citizens who have chosen to remain in the \[FromFromFromFrom.GetName\].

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

Tensions in the \[FromFromFromFrom.GetName\] have begun to escalate following an organised guerilla campaign between colonists on \[FromFromFrom.GetName\] and \[From.GetSpeciesName\] settlers on \[FromFrom.GetName\].

Maintaining the \[FromFromFromFrom.GetName\] is of prime importance to the \[Root.GetName\] to ensure peace with the \[From.GetName\], but many citizens on other worlds including \[Root.Capital.GetName\] have begun to demand the \[Root.GetName\] do more to protect its citizens who have chosen to remain in the \[FromFromFromFrom.GetName\].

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
    - Set variable *"nzTensionDMZ"* = 25

## Options (4)

1. Condemn the violence.
2. Offer economic support.
3. Offer defence support.
4. Do not respond.

## Option 1 of 4: Condemn the violence.

Button text key: `STH_maquis_story.3.a`

### Effects

- Small Fixed Influence Reward: **yes**
- ***Behind the scenes:***
  - **The source (4th level):**
    - Set variable *"nzTensionDMZ"* = 25
  - **The source:**
    - Trigger event [STH_maquis_dmz_story.20](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.20.md) after 28 days (random delay up to 7 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [Tension in the DMZ Continues](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.20.md) (`STH_maquis_dmz_story.20`)

## Option 2 of 4: Offer economic support.

Button text key: `STH_maquis_story.3.b`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 200

### Effects

- Medium Fixed Energy Reward: **yes**
- ***Behind the scenes:***
  - **The source (4th level):**
    - Set variable *"nzTensionDMZ"* = -25
    - Medium Fixed Energy Reward: **yes**
  - **The source:**
    - Trigger event [STH_maquis_dmz_story.21](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.21.md) after 14 days (random delay up to 4 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [\[FromFromFromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.21.md) (`STH_maquis_dmz_story.21`)

## Option 3 of 4: Offer defence support.

Button text key: `STH_maquis_story.3.c`

### Requires

The option can only be picked if:

- Has Minerals: Amount: at least 200

### Shows if

The option is only shown if:

- **The source (4th level):**
  - Set variable *"nzTensionDMZ"* = \[object Object\]

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
fromfromfromfrom = {
    check_variable = {
        which = nzTensionDMZ
        value > 30
    }
}
```

### Effects

- Medium Fixed Minerals Cost: **yes**
- ***Behind the scenes:***
  - **The source (4th level):**
    - Set variable *"nzTensionDMZ"* = 45
    - Medium Fixed Minerals Reward: **yes**
  - **The source:**
    - Trigger event [STH_maquis_dmz_story.22](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.22.md) after 7 days (random delay up to 2 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Triggers events

- [\[FromFromFromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.22.md) (`STH_maquis_dmz_story.22`)

## Option 4 of 4: Do not respond.

Button text key: `STH_maquis_story.3.d`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

## Triggered By (1)

Events that fire this event:

- [`STH_maquis_dmz_story.1`](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.1.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [Tension in the DMZ Continues](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.20.md) (`STH_maquis_dmz_story.20`) - from option 1
- [\[FromFromFromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.21.md) (`STH_maquis_dmz_story.21`) - from option 2
- [\[FromFromFromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.22.md) (`STH_maquis_dmz_story.22`) - from option 3

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [`STH_maquis_dmz_story.1`](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.1.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_maquis_dmz_story.1`](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.1.md)
- depth 1: [\[FromFromFromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_maquis_dmz_story.3.md) (`STH_maquis_dmz_story.3`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
