# Command Level Social

- **Type:** Event
- **ID:** `STH_galactic_features.3200`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3200](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3200)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Command Level Social (text key `STH_galactic_features.3200.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starbase74` ([image](https://www.stnewhorizons.org/pictures/starbase74.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

A command officer's life is normally all work and little play, however there are sometimes odd occassions following a tough assignment or conference that there is a small window for officers to get together and let their hair down.

It just so happens that such a window has opened at \[starbase_meeting_point.GetName\].

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 200
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 55
- Is player-controlled
- Is a normal country
- **None of these:**
  - Country flag *"social_event_cooldown"* is set
  - Country flag *"undine_vanguard"* is set
  - Country flag *"pralor_auxiliary"* is set
  - Country flag *"cravic_imperative"* is set
  - Country flag *"the_borg_collective"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Owned Starbase:**
  - **Where:**
    - Has Starbase Size: at least starbase_starport
  - Remember this as target *"starbase_meeting_point"*
  - Set Starbase Flag: Starbase Meeting Point

## Options (2)

1. You can't beat a good party.
2. There is no time for such frivolity.

## Option 1 of 2: You can't beat a good party.

Button text key: `STH_galactic_features.3200.a`

### Effects

- **Enable special project:**
  - Name: Time to relax
  - Location: Event Target:Starbase Meeting Point

## Option 2 of 2: There is no time for such frivolity.

Button text key: `STH_galactic_features.3200.b`

### Effects

- Set country flag *"social_event_cooldown"* (15 years)

### Flags set

`social_event_cooldown`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Triggered By (1)

Events that fire this event:

- [`STH_galactic_features.3212`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3212.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_galactic_features.3212`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3212.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_galactic_features.3212`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3212.md)
- depth 1: [Command Level Social](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3200.md) (`STH_galactic_features.3200`) <- **this event**

## Flags set by this event

`social_event_cooldown`, `starbase_meeting_point`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
