# STH_espionage_mechanic.9500

- **Type:** Event
- **ID:** `STH_espionage_mechanic.9500`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.9500](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.9500)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_espionage_mechanic.txt`

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- **Not:** Country flag *"sth_romulan_covert_pressure_recent"* is set
- **For any country where:**
  - Is AI-controlled
  - Has Tal Shiar: **yes**
  - Has communications with The root scope
  - **Not:** Is the same as The root scope

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **85:**
  - **15:**
    - **Pick a random country:**
      - **Where:**
        - Is AI-controlled
        - Has Tal Shiar: **yes**
        - Has communications with The root scope
        - **Not:** Is the same as The root scope
      - Remember this as target *"sth_romulan_covert_pressure_source"*
    - **If the following is true:**
      - Target "sth romulan covert pressure source" exists
    - **Then do:**
      - Set country flag *"sth_romulan_covert_pressure_recent"* (3600 days)
      - Trigger event [STH_espionage_mechanic.9501](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9501.md) after 3 days (random delay up to 30 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [Tal Shiar Activity Detected](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9501.md) (`STH_espionage_mechanic.9501`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_espionage_mechanic.9500`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9500.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_espionage_mechanic.9500`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9500.md) <- **this event**
- depth 1: [Tal Shiar Activity Detected](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9501.md) (`STH_espionage_mechanic.9501`)

## Flags set by this event

`sth_romulan_covert_pressure_recent`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
