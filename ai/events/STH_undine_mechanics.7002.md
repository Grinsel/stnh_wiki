# Undine Cellular Contamination

- **Type:** Event
- **ID:** `STH_undine_mechanics.7002`
- **Listed in:** [Events > STH_undine_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-undine-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_mechanics&selectedEvent=STH_undine_mechanics.7002](https://www.stnewhorizons.org/events.html?namespace=STH_undine_mechanics&selectedEvent=STH_undine_mechanics.7002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_mechanics` (faction: species_8472, category: misc, 14 events)
- **Title:** Undine Cellular Contamination (text key `STH_undine_mechanics.7002.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undineCells` ([image](https://www.stnewhorizons.org/pictures/undineCells.webp))
- **Source file:** `STH_undine_mechanics_events.txt`

## Description

Our recovery teams on \[from.GetName\] report residual Undine aggressive cells throughout the local biosphere. The planet has not simply been occupied; it has been wounded at a biological level.

Containment is possible, but our scientists warn that conventional reconstruction will not be enough.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Is Undine Empire: **no**
- The source exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_undine_recovered_world_briefing_seen"*
- **The source:**
  - Remember this as target *"sth_undine_recovered_world"*
- Sth Undine Unlock Cell Countermeasure Research Effect: **yes**

## Options (1)

1. Establish quarantine cordons.

## Option 1 of 1: Establish quarantine cordons.

Button text key: `STH_undine_mechanics.7002.a`

## Flags set by this event

`sth_undine_recovered_world_briefing_seen`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
