# Borg Cube Defeated!

- **Type:** Event
- **ID:** `STH_borg_story.62`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.62](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.62)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Borg Cube Defeated! (text key `STH_borg_story.62.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgExplosion` ([image](https://www.stnewhorizons.org/pictures/borg_explosion.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

In one of the greatest days for \[Root.GetName\] the mighty Borg Assimilation Cube has been destroyed thanks to the brilliance of our military and the courage of our officers and brave crewmen who risked their lives to defend their home. The wreckage of the Cube spreads across a vast quantity of space and the salvage could prove useful. However right now is a time to celebrate.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"failed_to_stop_borg_cube"* is set
- The source exists
- **The source:**
  - Country flag *"assimilation_cube_country"* is set
- **FromFromFrom:**
  - Fleet flag *"borg_assimilation_fleet_1"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove global flag *"borg_359_event"*
- **Target "borg target invasion":**
  - Remove country flag *"recent_borg_target"*
  - **Set Closed Borders:**
    - Who: Event Target:BorgCollective
    - Status: **no**
- **Target "borg planet target":**
  - Remove planet flag *"borg_planet_target"*
- **For every country:**
  - **Where:**
    - Is Neighbor Of: Event Target:Borg Target Invasion
    - **None of these:**
      - Is the same as The root scope
      - Is the same as The root scope -> The source
  - Trigger event [STH_borg_story.59](https://www.stnewhorizons.org/ai/events/STH_borg_story.59.md)
- **If the following is true:**
  - Country flag *"united_federation_of_planets"* is set
  - **Any one of:**
    - **All of:**
      - Is Tng Era: **yes**
      - Years passed: more than 70
    - Country flag *"previous_borg_victim"* is set
- **Then do:**
  - Trigger event [STH_borg_story.73](https://www.stnewhorizons.org/ai/events/STH_borg_story.73.md) after 2 days

## Options (1)

1. A vital victory.

## Option 1 of 1: A vital victory.

Button text key: `STH_borg_story.62.a`

### Effects

- Gain Minerals +5000, Energy Credits +5000
- **Add Stored Research:**
  - Type: Engineering
  - `amount = 5000`
- Add Relic: Borg Hull Fragment
- Set country flag *"previous_borg_victim"*
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"the_borg_collective"* is set
    - Trigger event [STH_borg_story.59](https://www.stnewhorizons.org/ai/events/STH_borg_story.59.md)
    - End event chain: *"borg_invasion_chain"*

### Triggers events

- [Assimilation Cube Destroyed](https://www.stnewhorizons.org/ai/events/STH_borg_story.59.md) (`STH_borg_story.59`)

### Flags set

`previous_borg_victim`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (2)

Events this event fires:

- [Assimilation Cube Destroyed](https://www.stnewhorizons.org/ai/events/STH_borg_story.59.md) (`STH_borg_story.59`) - from option 1
- [They went back and assimilated Earth](https://www.stnewhorizons.org/ai/events/STH_borg_story.73.md) (`STH_borg_story.73`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`) <- **this event**
- depth 1: [Assimilation Cube Destroyed](https://www.stnewhorizons.org/ai/events/STH_borg_story.59.md) (`STH_borg_story.59`)
- depth 1: [They went back and assimilated Earth](https://www.stnewhorizons.org/ai/events/STH_borg_story.73.md) (`STH_borg_story.73`)
- depth 2: [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.112.md) (`STH_borg_story.112`)
- depth 3: [First Contact Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.107.md) (`STH_borg_story.107`)
- depth 3: [A new history](https://www.stnewhorizons.org/ai/events/STH_borg_story.108.md) (`STH_borg_story.108`)
- depth 4: [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md)
- depth 5: [This far, no further!](https://www.stnewhorizons.org/ai/events/STH_borg_story.95.md) (`STH_borg_story.95`)
- depth 5: [First Contact](https://www.stnewhorizons.org/ai/events/STH_borg_story.103.md) (`STH_borg_story.103`)
- depth 5: [First Contact](https://www.stnewhorizons.org/ai/events/STH_borg_story.104.md) (`STH_borg_story.104`)
- depth 5: [First Contact](https://www.stnewhorizons.org/ai/events/STH_borg_story.105.md) (`STH_borg_story.105`)
- depth 5: [First Contact Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.106.md) (`STH_borg_story.106`)
- depth 5: [A new first contact](https://www.stnewhorizons.org/ai/events/STH_borg_story.109.md) (`STH_borg_story.109`)
- depth 5: [Resistance is Futile](https://www.stnewhorizons.org/ai/events/STH_borg_story.100.md) (`STH_borg_story.100`)
- depth 5: [A noble sacrifice.](https://www.stnewhorizons.org/ai/events/STH_borg_story.101.md) (`STH_borg_story.101`)
- depth 5: [Her reign is over](https://www.stnewhorizons.org/ai/events/STH_borg_story.98.md) (`STH_borg_story.98`)
- depth 5: [Captain and Borg Queen Dead](https://www.stnewhorizons.org/ai/events/STH_borg_story.99.md) (`STH_borg_story.99`)
- depth 6: [Warp speed achieved](https://www.stnewhorizons.org/ai/events/STH_borg_story.91.md) (`STH_borg_story.91`)
- depth 6: [The Queen](https://www.stnewhorizons.org/ai/events/STH_borg_story.96.md) (`STH_borg_story.96`)
- depth 6: [Warp speed achieved](https://www.stnewhorizons.org/ai/events/STH_borg_story.93.md) (`STH_borg_story.93`)
- depth 6: [The Phoenix has been destroyed](https://www.stnewhorizons.org/ai/events/STH_borg_story.94.md) (`STH_borg_story.94`)
- depth 6: [Borg Invasion defeated](https://www.stnewhorizons.org/ai/events/STH_borg_story.110.md) (`STH_borg_story.110`)
- depth 6: [Borg Invasion defeated](https://www.stnewhorizons.org/ai/events/STH_borg_story.111.md) (`STH_borg_story.111`)
- depth 6: [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.113.md) (`STH_borg_story.113`)
- depth 6: [`STH_borg_story.97`](https://www.stnewhorizons.org/ai/events/STH_borg_story.97.md)
- depth 7: [The flight of the Phoenix](https://www.stnewhorizons.org/ai/events/STH_borg_story.90.md) (`STH_borg_story.90`)
- depth 7: [Failed to achieve warp speed](https://www.stnewhorizons.org/ai/events/STH_borg_story.92.md) (`STH_borg_story.92`)
- depth 8: [The flight of the Phoenix](https://www.stnewhorizons.org/ai/events/STH_borg_story.89.md) (`STH_borg_story.89`)
- depth 9: [Unable to destroy the beacon](https://www.stnewhorizons.org/ai/events/STH_borg_story.88.md) (`STH_borg_story.88`)
- depth 9: [The Interplexing Beacon destroyed but ship takes damage](https://www.stnewhorizons.org/ai/events/STH_borg_story.85.md) (`STH_borg_story.85`)
- depth 9: [Starship destroyed](https://www.stnewhorizons.org/ai/events/STH_borg_story.86.md) (`STH_borg_story.86`)
- depth 9: [The Interplexing Beacon destroyed](https://www.stnewhorizons.org/ai/events/STH_borg_story.87.md) (`STH_borg_story.87`)
- depth 9: [The Interplexing Beacon destroyed](https://www.stnewhorizons.org/ai/events/STH_borg_story.84.md) (`STH_borg_story.84`)
- depth 10: [The outer hull](https://www.stnewhorizons.org/ai/events/STH_borg_story.83.md) (`STH_borg_story.83`)
- depth 11: [The Borg advance](https://www.stnewhorizons.org/ai/events/STH_borg_story.82.md) (`STH_borg_story.82`)
- depth 12: [This is no time to argue about time](https://www.stnewhorizons.org/ai/events/STH_borg_story.81.md) (`STH_borg_story.81`)
- depth 12: [Borg on \[sth_first_contact_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.80.md) (`STH_borg_story.80`)
- depth 13: [Borg on \[sth_first_contact_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.79.md) (`STH_borg_story.79`)
- depth 14: [The voice of the collective](https://www.stnewhorizons.org/ai/events/STH_borg_story.78.md) (`STH_borg_story.78`)
- depth 15: [Bozeman, Montana](https://www.stnewhorizons.org/ai/events/STH_borg_story.76.md) (`STH_borg_story.76`)
- depth 15: [Bozeman, Montana](https://www.stnewhorizons.org/ai/events/STH_borg_story.77.md) (`STH_borg_story.77`)
- depth 16: [April fourth, two thousand sixty-three](https://www.stnewhorizons.org/ai/events/STH_borg_story.75.md) (`STH_borg_story.75`)
- depth 17: [`STH_borg_story.74`](https://www.stnewhorizons.org/ai/events/STH_borg_story.74.md)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `borg_invasion_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_borgTMPEra`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (5):** [\[borg_target_invasion.GetName\] Defense Perimeter Breached](https://www.stnewhorizons.org/ai/events/STH_borg_story.53.md) (`STH_borg_story.53`), [Planetary Assimilation Underway](https://www.stnewhorizons.org/ai/events/STH_borg_story.65.md) (`STH_borg_story.65`), [Assimilation of \[borg_planet_target.GetName\] Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.69.md) (`STH_borg_story.69`), [Borg Invasion defeated](https://www.stnewhorizons.org/ai/events/STH_borg_story.110.md) (`STH_borg_story.110`), [Borg Invasion defeated](https://www.stnewhorizons.org/ai/events/STH_borg_story.111.md) (`STH_borg_story.111`)

## Flags set by this event

`previous_borg_victim`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
