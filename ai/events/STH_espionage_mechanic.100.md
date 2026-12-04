# Undine Infiltration

- **Type:** Event
- **ID:** `STH_espionage_mechanic.100`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.100](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** Undine Infiltration (text key `STH_espionage_mechanic.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undineThreat` ([image](https://www.stnewhorizons.org/pictures/undineThreat.webp))
- **Source file:** `STH_espionage_mechanic.txt`

## Description

Our specially bread infiltration warriors, often referred to as the Caretakers, have trained for many years to alter their biology to take on the appearance of another species. These agents can then infiltrate and sow disruption. New operations can be setup via the Espionage Screen. From here we can manage our warriors in the field.

## Trigger Conditions

The event can only fire if:

- Is Undine Empire: **yes**
- **Not:** Has policy: *"twoyearly_OFF"*
- Known empires: more than 2

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"recent_espionage_mechanic"* (600 days)
- **The leader:**
  - Remember this as target *"countryRuler"*

## Options (3)

1. Send a leader to become an asset.
2. Recall an Infiltrator from action.
3. End committee session.

## Option 1 of 3: Send a leader to become an asset.

Button text key: `STH_espionage_mechanic.100.a`

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: OR Leader Class: Scientist
  - **Kill leader:**
    - Show Notification: **no**
- **Pick a random spy network:**
  - **Where:**
    - **The owner:**
      - Is the same as The root scope
  - **Create espionage asset:**
    - Type: Undine Infiltrator

## Option 2 of 3: Recall an Infiltrator from action.

Button text key: `STH_espionage_mechanic.100.b`

### Requires

The option can only be picked if:

- **For any country where:**
  - Is a normal country
  - **For any owned leader where:**
    - Leader flag *"undine_infiltrator_for:@Root"* is set

### Shows if

The option is only shown if:

- **For any country where:**
  - Is a normal country
  - **For any owned leader where:**
    - Leader flag *"undine_infiltrator_for:@Root"* is set

### Effects

- Trigger event [STH_espionage_mechanic.150](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.150.md)

### Triggers events

- [Undine Infiltration](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.150.md) (`STH_espionage_mechanic.150`)

## Option 3 of 3: End committee session.

Button text key: `STH_espionage_mechanic.2.f`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Triggered By (1)

Events that fire this event:

- [Undine Infiltration](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.150.md) (`STH_espionage_mechanic.150`) - via option 6 "Back."

## Triggers (1)

Events this event fires:

- [Undine Infiltration](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.150.md) (`STH_espionage_mechanic.150`) - from option 2

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Undine Infiltration](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.100.md) (`STH_espionage_mechanic.100`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Undine Infiltration](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.100.md) (`STH_espionage_mechanic.100`) <- **this event**
- depth 1: [Undine Infiltration](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.150.md) (`STH_espionage_mechanic.150`)
- depth 2: [Infiltrator Missing in Action](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.151.md) (`STH_espionage_mechanic.151`)
- depth 2: [Infiltrator Recovered](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.152.md) (`STH_espionage_mechanic.152`)

## Flags set by this event

`recent_espionage_mechanic`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
