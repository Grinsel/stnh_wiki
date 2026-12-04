# Iconian Empire Defeated

- **Type:** Event
- **ID:** `sth_iconian_crisis.43`
- **Listed in:** [Events > sth_iconian_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-iconian-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.43](https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.43)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_iconian_crisis` (faction: generic, category: crisis, 34 events)
- **Title:** Iconian Empire Defeated (text key `sth_iconian_crisis.43.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_iconiaPlanet2` ([image](https://www.stnewhorizons.org/pictures/iconiaPlanet2.webp))
- **Source file:** `STH_iconian_events.txt`

## Description

Following many lives lost and the sacrifices made by our troops and those from other empires, the Iconian hold over their former territory has been weakened to the point that the ancient superpower has retreated back to its remaining stronghold at the centre of our galaxy.

Whilst they remain dormant the threat is no longer active, but there might come a day when they once again re-awaken and threaten all our lives.

## Options (1)

1. For now we can celebrate.

## Option 1 of 1: For now we can celebrate.

Button text key: `sth_iconian_crisis.43.a`

### Effects

- Large Scaling Unity Reward: **yes**
- Set global flag *"iconian_crisis_finished"*
- End event chain: *"iconian_crisis_chain"*

### Flags set

`iconian_crisis_finished`

## Triggered By (1)

Events that fire this event:

- [`sth_iconian_crisis.42`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.42.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [\[Root.GetName\] has been reclaimed](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.41.md) (`sth_iconian_crisis.41`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [\[Root.GetName\] has been reclaimed](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.41.md) (`sth_iconian_crisis.41`)
- depth 1: [`sth_iconian_crisis.42`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.42.md)
- depth 2: [Iconian Empire Defeated](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.43.md) (`sth_iconian_crisis.43`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `iconian_crisis_chain`

- **Title:** none in the data
- **Counters:** `iconian_num_invaded_planets` (goal )
- **Picture:** `sth_GFX_evt_iconianProbe`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (2):** [\[FromFrom.GetName\] has fallen](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.40.md) (`sth_iconian_crisis.40`), [\[Root.GetName\] has been reclaimed](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.41.md) (`sth_iconian_crisis.41`)

## Flags set by this event

`iconian_crisis_finished`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
