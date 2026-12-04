# Planetary Assimilation Underway

- **Type:** Event
- **ID:** `STH_borg_story.65`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.65](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.65)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Planetary Assimilation Underway (text key `STH_borg_story.65.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgPlanet1` ([image](https://www.stnewhorizons.org/pictures/borgPlanet1.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Primary objective complete, defensive units have been neutralised, control of planetary resources has been established. Moving to secondary objectives, predicted assimilation targets have been established and population will be assimilated.

Assimilation Cube 100359 will be dismantled to facilitate immediate construction of a transwarp conduit to this spatial grid.

## Description variant 2 of 2

Primary objective complete, defensive units have been neutralised, control of planetary resources has been established. Moving to secondary objectives, predicted assimilation targets have been established and population will be assimilated.

## Trigger Conditions

The event can only fire if:

- Country flag *"the_borg_collective"* is set

## Options (1)

1. Return to primary operations.

## Option 1 of 1: Return to primary operations.

Button text key: `BORG_UNDERSTOOD`

### Effects

- Gain Trained Officers +400, Deuterium +100
- End event chain: *"borg_invasion_chain"*
- ***Behind the scenes:***
  - **If the following is true:**
    - Target "borg assimilation fleet 1" exists
  - **Then do:**
    - **Target "borg assimilation fleet 1":**
      - Delete Fleet: This
    - **Target "borg planet target":**
      - **The star system:**
        - **Spawn Megastructure:**
          - Name: Transwarp Conduit
          - Type: Transwarp Conduit
          - +0 Orbit Distance
          - Owner: Event Target:BorgCollective
          - Graphical Culture: Event Target:BorgCollective
          - Coords From: Star
  - **Target "assimilation cube country":**
    - **Every Owned Army:**
      - Remove Army: **yes**

## Triggered By (1)

Events that fire this event:

- [\[Root.capital_scope.GetName\] has fallen](https://www.stnewhorizons.org/ai/events/STH_borg_story.63.md) (`STH_borg_story.63`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [\[Root.capital_scope.GetName\] has fallen](https://www.stnewhorizons.org/ai/events/STH_borg_story.63.md) (`STH_borg_story.63`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [\[Root.capital_scope.GetName\] has fallen](https://www.stnewhorizons.org/ai/events/STH_borg_story.63.md) (`STH_borg_story.63`)
- depth 1: [Planetary Assimilation Underway](https://www.stnewhorizons.org/ai/events/STH_borg_story.65.md) (`STH_borg_story.65`) <- **this event**
- depth 1: [Planetary Assimilation Underway](https://www.stnewhorizons.org/ai/events/STH_borg_story.66.md) (`STH_borg_story.66`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `borg_invasion_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_borgTMPEra`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (5):** [\[borg_target_invasion.GetName\] Defense Perimeter Breached](https://www.stnewhorizons.org/ai/events/STH_borg_story.53.md) (`STH_borg_story.53`), [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`), [Assimilation of \[borg_planet_target.GetName\] Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.69.md) (`STH_borg_story.69`), [Borg Invasion defeated](https://www.stnewhorizons.org/ai/events/STH_borg_story.110.md) (`STH_borg_story.110`), [Borg Invasion defeated](https://www.stnewhorizons.org/ai/events/STH_borg_story.111.md) (`STH_borg_story.111`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
