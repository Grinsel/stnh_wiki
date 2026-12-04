# The edge of the Galaxy

- **Type:** Event
- **ID:** `STH_hazards.50`
- **Listed in:** [Events > STH_hazards](https://www.stnewhorizons.org/ai/events/groups/sth-hazards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hazards&selectedEvent=STH_hazards.50](https://www.stnewhorizons.org/events.html?namespace=STH_hazards&selectedEvent=STH_hazards.50)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_hazards` (faction: generic, category: misc, 8 events)
- **Title:** The edge of the Galaxy (text key `STH_hazards.50.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_galactic_edge` ([image](https://www.stnewhorizons.org/pictures/galactic_edge.webp))
- **Source file:** `STH_hazard_events.txt`

## Description

The \[This.GetName\] has reached a galactic barrier, this signifies a tremendous distance across a vast stretch of space, and through the dangerous galactic barrier.

Before \[This.GetName\] begins the journey do you wish to abandon the venture across this void.

## Trigger Conditions

The event can only fire if:

- **FROM:**
  - Star flag *"deep_space_system"* is set OR Star flag *"galactic_barrier"* is set
- **Not:** Global flag *"sth_galactic_warning_ignore"* is set

## Options (4)

1. Return to the capital.
2. Abandon the journey.
3. Continue the journey.
4. Continue with no further warnings.

## Option 1 of 4: Return to the capital.

Button text key: `STH_hazards.50.a`

### Requires

The option can only be picked if:

- **The owner:**
  - Has Influence: Amount: more than 500
  - Has Dilithium: Amount: more than 100

### Effects

- **The owner:**
  - Gain Influence -500, Dilithium -100
- Set Location: Root.Owner.Capital Scope

## Option 2 of 4: Abandon the journey.

Button text key: `STH_hazards.50.b`

### Effects

- Set Mia: Mia Return Home

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

## Option 3 of 4: Continue the journey.

Button text key: `STH_hazards.50.c`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x2)** if
  - **The owner:**
    - Is at war

## Option 4 of 4: Continue with no further warnings.

Button text key: `STH_hazards.50.d`

**Tooltip:** *You will not receive any further chances to avoid this system or others like it. You know what you are doing after all.* (key `STH_hazards.50.d.tooltip`)

### Effects

- Set global flag *"sth_galactic_warning_ignore"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Flags set

`sth_galactic_warning_ignore`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_system_fleet`

## Flags set by this event

`sth_galactic_warning_ignore`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
