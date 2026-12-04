# Fluidic Space

- **Type:** Event
- **ID:** `STH_undine_crisis.1`
- **Listed in:** [Events > STH_undine_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-undine-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_crisis&selectedEvent=STH_undine_crisis.1](https://www.stnewhorizons.org/events.html?namespace=STH_undine_crisis&selectedEvent=STH_undine_crisis.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_crisis` (faction: species_8472, category: crisis, 17 events)
- **Title:** Fluidic Space (text key `STH_undine_crisis.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_undineBorg1` ([image](https://www.stnewhorizons.org/pictures/undineBorg1.webp))
- **Source file:** `STH_undine_crisis.txt`

## Description

The paths to perfection are many, but one so far untaken lies within Fluidic Space. The \[Root.GetName\] has only limited data about this strange domain, at parallel yet wholly encircled by our own universe.

With sufficient time and effort, the Collective may be able to open a portal to Fluidic Space and learn the secrets within... whatever they may be.

## Trigger Conditions

The event can only fire if:

- Are Crisis Allowed: **yes**
- Are Story Events Allowed: **yes**
- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: more than 215
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: more than 71
- Country flag *"the_borg_collective"* is set
- **None of these:**
  - Global flag *"undine_human_start"* is set
  - Has communications with Target "undine vanguard"
  - Country flag *"fluidic_space_discovered"* is set
- **Any one of:**
  - Global flag *"STH_canon_mode_on"* is set
  - Global flag *"galactic_war_YES"* is set
  - Fleet power: more than 50000

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"fluidic_space_discovered"*

## Options (2)

1. The risks are too great.
2. Proceed.

## Option 1 of 2: The risks are too great.

Button text key: `STH_undine_crisis.1.a`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 20`

## Option 2 of 2: Proceed.

Button text key: `STH_undine_crisis.1.b`

### Effects

- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Has communications with The root scope
      - **Not:** Is Country: Root
    - Trigger event [STH_undine_crisis.2](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.2.md) after 28 days (random delay up to 7 days)
  - Trigger event [STH_undine_crisis.3](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.3.md) after 360 days (random delay up to 180 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Triggers events

- [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.2.md) (`STH_undine_crisis.2`)
- [Fluidic Space](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.3.md) (`STH_undine_crisis.3`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggers (2)

Events this event fires:

- [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.2.md) (`STH_undine_crisis.2`) - from option 2
- [Fluidic Space](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.3.md) (`STH_undine_crisis.3`) - from option 2

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Fluidic Space](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.1.md) (`STH_undine_crisis.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Fluidic Space](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.1.md) (`STH_undine_crisis.1`) <- **this event**
- depth 1: [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.2.md) (`STH_undine_crisis.2`)
- depth 1: [Fluidic Space](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.3.md) (`STH_undine_crisis.3`)
- depth 2: [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.4.md) (`STH_undine_crisis.4`)
- depth 2: [Fluidic Space](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.5.md) (`STH_undine_crisis.5`)
- depth 3: [Fluidic Invasion](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.6.md) (`STH_undine_crisis.6`)
- depth 3: [Fluidic Invasion](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.7.md) (`STH_undine_crisis.7`)

## Flags set by this event

`fluidic_space_discovered`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
