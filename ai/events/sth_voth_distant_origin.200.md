# The Verdict of the Ministry

- **Type:** Event
- **ID:** `sth_voth_distant_origin.200`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.200](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.200)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_distant_origin` (faction: generic, category: misc, 41 events)
- **Title:** The Verdict of the Ministry (text key `sth_voth_distant_origin.200.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_voth_city_ship_2` ([image](https://www.stnewhorizons.org/pictures/voth_city_ship_2.webp))
- **Source file:** `STH_voth_distant_origin_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

The Ministry of Elders can no longer deny the evidence, and the response from the cradle world has only sharpened the debate. Some among the elders argue that dialogue and measured exchange prove this truth can strengthen us. Others insist that even a civil answer does not change what was lost. The Ministry must render its verdict.

**Condition** (this text is used if):

- Country flag *"sth_voth_earth_exchange_allowed"* is set OR Country flag *"sth_voth_earth_dialogue_offered"* is set

## Description variant 2 of 4

The Ministry of Elders can no longer deny the evidence, yet the response from the cradle world has inflamed every hardline voice aboard the city-ships. Access was refused. Archives were closed. To many, that insult proves the lost cradle was not merely forgotten, but withheld. The Ministry must now decide what that truth requires.

**Condition** (this text is used if):

- Country flag *"sth_voth_earth_access_refused"* is set

## Description variant 3 of 4

The Ministry of Elders can no longer deny the evidence, but the reaction from the cradle world has given new strength to those who preach secrecy and control. If even the keepers of the blue world prefer silence, some argue, then perhaps the old doctrine was wisdom rather than fear. The Ministry must decide whether truth endures, conquers, or is buried.

**Condition** (this text is used if):

- Country flag *"sth_voth_earth_encounter_classified"* is set

## Description variant 4 of 4

The Ministry of Elders can no longer pretend that the recovered evidence is a mere scholarly aberration. The blue cradle exists. The ancestral chain is real. What remains unsettled is what this truth demands of us. Shall the Distant Origin become a source of renewal, a mandate for reclamation, or a heresy contained beneath eternal doctrine?

## Trigger Conditions

The event can only fire if:

- Voth Distant Origin Can Choose Path: **yes**

## Options (3)

1. Truth strengthens us. Begin the Great Remembering.
2. Earth is our cradle. Prepare the Great Reclamation.
3. Doctrine must outlive truth.

## Option 1 of 3: Truth strengthens us. Begin the Great Remembering.

Button text key: `sth_voth_distant_origin.200.a`

### Effects

- Voth Distant Origin Choose Remembrance Effect: **yes**
- Set variable *"sth_voth_origin_truth_progress"* = 1
- Set variable *"sth_voth_remembrance_pressure"* = 1
- Gain Society Research +400, Unity +200, Energy Credits +250
- **If the following is true:**
  - Country flag *"sth_voth_earth_exchange_allowed"* is set OR Country flag *"sth_voth_earth_dialogue_offered"* is set
- **Then do:**
  - Set country flag *"sth_voth_future_earth_accord"*
  - **If the following is true:**
    - Target "sth voth distant origin earth owner" exists
  - **Then do:**
    - **Target "sth voth distant origin earth owner":**
      - Set country flag *"sth_voth_future_earth_accord"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **More likely (x2)** if
  - Set variable *"sth_voth_remembrance_pressure"* = \[object Object\]
- **More likely (x2)** if
  - Set variable *"sth_voth_origin_truth_progress"* = \[object Object\]
- **More likely (x1.5)** if
  - Country flag *"sth_voth_earth_exchange_allowed"* is set OR Country flag *"sth_voth_earth_dialogue_offered"* is set

Raw data (game script form) of the entries shown above as "[object Object]" (the wiki's readable view cannot display these values):

```text
modifier = {
    factor = 2
    check_variable = {
        which = sth_voth_remembrance_pressure
        value >= 4
    }
}
modifier = {
    factor = 2
    check_variable = {
        which = sth_voth_origin_truth_progress
        value >= 5
    }
}
```

### Flags set

`sth_voth_future_earth_accord`

## Option 2 of 3: Earth is our cradle. Prepare the Great Reclamation.

Button text key: `sth_voth_distant_origin.200.b`

### Effects

- Voth Distant Origin Choose Reclamation Effect: **yes**
- Set variable *"sth_voth_reclamation_pressure"* = 1
- Gain Influence +150, Alloys +750, Energy Credits +300
- Set country flag *"sth_voth_future_earth_ultimatum_prepared"*
- **If the following is true:**
  - Target "sth voth distant origin earth owner" exists
- **Then do:**
  - **Target "sth voth distant origin earth owner":**
    - Set country flag *"sth_voth_future_voth_reclamation_warning_pending"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **More likely (x2)** if
  - Set variable *"sth_voth_reclamation_pressure"* = \[object Object\]
- **More likely (x1.5)** if Country flag *"sth_voth_earth_access_refused"* is set
- **Less likely (x0.75)** if
  - Country flag *"sth_voth_earth_exchange_allowed"* is set OR Country flag *"sth_voth_earth_dialogue_offered"* is set

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
modifier = {
    factor = 2
    check_variable = {
        which = sth_voth_reclamation_pressure
        value >= 4
    }
}
```

### Flags set

`sth_voth_future_earth_ultimatum_prepared`, `sth_voth_future_voth_reclamation_warning_pending`

## Option 3 of 3: Doctrine must outlive truth.

Button text key: `sth_voth_distant_origin.200.c`

### Effects

- Voth Distant Origin Choose Doctrine Effect: **yes**
- Set variable *"sth_voth_doctrine_pressure"* = 1
- Gain Unity +300
- Set country flag *"sth_voth_future_earth_content_suppressed"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **More likely (x2)** if
  - Set variable *"sth_voth_doctrine_pressure"* = \[object Object\]
- **More likely (x1.5)** if Country flag *"sth_voth_earth_encounter_classified"* is set
- **Less likely (x0.75)** if
  - Country flag *"sth_voth_earth_exchange_allowed"* is set OR Country flag *"sth_voth_earth_dialogue_offered"* is set

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
modifier = {
    factor = 2
    check_variable = {
        which = sth_voth_doctrine_pressure
        value >= 4
    }
}
```

### Flags set

`sth_voth_future_earth_content_suppressed`

## Triggered By (1)

Events that fire this event:

- [`sth_voth_distant_origin.201`](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.201.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`sth_voth_distant_origin.201`](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.201.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_voth_distant_origin.201`](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.201.md)
- depth 1: [The Verdict of the Ministry](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.200.md) (`sth_voth_distant_origin.200`) <- **this event**

## Flags set by this event

`sth_voth_future_earth_accord`, `sth_voth_future_earth_content_suppressed`, `sth_voth_future_earth_ultimatum_prepared`, `sth_voth_future_voth_reclamation_warning_pending`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
