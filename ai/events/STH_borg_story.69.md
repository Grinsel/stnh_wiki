# Assimilation of \[borg_planet_target.GetName\] Failed

- **Type:** Event
- **ID:** `STH_borg_story.69`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.69](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.69)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Assimilation of \[borg_planet_target.GetName\] Failed (text key `STH_borg_story.69.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgExplosion` ([image](https://www.stnewhorizons.org/pictures/borg_explosion.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

We have lost long range signals from our Nexus on \[borg_planet_target.GetName\]. We no longer hear the voices of our drones on the planet's surface, nor those aboard the Assimilation Cube in orbit. Without their link to the Collective the drones will not be able to function. Sending termination signal now. Initiating fallback command routines. Estimating damage to the Collectives as significant.

## Trigger Conditions

The event can only fire if:

- Country flag *"the_borg_collective"* is set

## Options (1)

1. Return to primary operations.

## Option 1 of 1: Return to primary operations.

Button text key: `BORG_UNDERSTOOD`

### Effects

- Gain Trained Officers -400, Deuterium -100, Influence -150
- End event chain: *"borg_invasion_chain"*

## Triggered By (2)

Events that fire this event:

- [\[borg_planet_target.GetName\] Successfully Defended](https://www.stnewhorizons.org/ai/events/STH_borg_story.68.md) (`STH_borg_story.68`) - via its own effects (not a specific option)
- [\[borg_planet_target.GetName\] Successfully Defended](https://www.stnewhorizons.org/ai/events/STH_borg_story.129.md) (`STH_borg_story.129`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [\[borg_planet_target.GetName\] Successfully Defended](https://www.stnewhorizons.org/ai/events/STH_borg_story.68.md) (`STH_borg_story.68`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [\[borg_planet_target.GetName\] Successfully Defended](https://www.stnewhorizons.org/ai/events/STH_borg_story.68.md) (`STH_borg_story.68`)
- depth 1: [Assimilation of \[borg_planet_target.GetName\] Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.69.md) (`STH_borg_story.69`) <- **this event**
- depth 1: [Borg Defeated on \[borg_planet_target.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.70.md) (`STH_borg_story.70`)
- depth 2: [\[borg_planet_target.GetName\] Successfully Defended](https://www.stnewhorizons.org/ai/events/STH_borg_story.129.md) (`STH_borg_story.129`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `borg_invasion_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_borgTMPEra`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (5):** [\[borg_target_invasion.GetName\] Defense Perimeter Breached](https://www.stnewhorizons.org/ai/events/STH_borg_story.53.md) (`STH_borg_story.53`), [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`), [Planetary Assimilation Underway](https://www.stnewhorizons.org/ai/events/STH_borg_story.65.md) (`STH_borg_story.65`), [Borg Invasion defeated](https://www.stnewhorizons.org/ai/events/STH_borg_story.110.md) (`STH_borg_story.110`), [Borg Invasion defeated](https://www.stnewhorizons.org/ai/events/STH_borg_story.111.md) (`STH_borg_story.111`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
