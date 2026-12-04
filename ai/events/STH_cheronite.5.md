# The Last Battlefield

- **Type:** Event
- **ID:** `STH_cheronite.5`
- **Listed in:** [Events > STH_cheronite](https://www.stnewhorizons.org/ai/events/groups/sth-cheronite.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cheronite&selectedEvent=STH_cheronite.5](https://www.stnewhorizons.org/events.html?namespace=STH_cheronite&selectedEvent=STH_cheronite.5)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_cheronite` (faction: generic, category: story, 10 events)
- **Title:** The Last Battlefield (text key `STH_cheronite.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Location scope:** `event_target:cheronite_capital_world`
- **Picture:** `GFX_evt_nuclear_explosion` ([image](https://www.stnewhorizons.org/pictures/nuclear_explosion.webp))
- **Source file:** `STH_cheronite_story_events.txt`

## Description

Once \[root.GetName\] have entered the \[cheronite_system.GetName\] system, Captain \[root.leader.GetName\] immediately ordered to begin scanning \[cheronite_capital_world.GetName\]. Scans have revealed no life signs on the planet. Several large cities are completely in ruins, planetary transportation systems, though quite extensive, are completely devoid of traffic. There is no evidence of natural disaster, yet there are vast numbers of unburied corpses in all cities. All this leads to a conclusion that a devastating war has destroyed the planet and all its population. To learn more Captain \[root.leader.GetName\] has decided to send an away mission to the planet surface.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Event chain *"last_battlefield_chain"* is active
- Ship class is **Military Ship** OR Ship class is **Science Ship**
- **The source:**
  - **Any System Planet:**
    - Has Carrier Flag: Cheronite Capital World

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"reached_cheron"*
  - Remember this globally as target *"reached_cheron"*
  - Remove Point Of Interest: Last Battlefield Poi.1
- **The source:**
  - **Random System Planet:**
    - **Where:**
      - Has Carrier Flag: Cheronite Capital World
    - **Enable special project:**
      - Name: Expedition to Cheron
      - Location: This
      - Owner: Root.Owner
- **For every country:**
  - **Where:**
    - Event chain *"last_battlefield_chain"* is active
    - **Not:** Country flag *"reached_cheron"* is set
  - Trigger event [STH_cheronite.6](https://www.stnewhorizons.org/ai/events/STH_cheronite.6.md)

## Options (1)

1. Investigate the ruins.

## Option 1 of 1: Investigate the ruins.

Button text key: `STH_cheronite.5.a`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_system`

## Triggers (1)

Events this event fires:

- [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.6.md) (`STH_cheronite.6`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.5.md) (`STH_cheronite.5`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.5.md) (`STH_cheronite.5`) <- **this event**
- depth 1: [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.6.md) (`STH_cheronite.6`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `last_battlefield_chain`

- **Title:** none in the data
- **Picture:** `GFX_evt_nuclear_explosion`
- **Source file:** `STH_cheronite_event_chains.txt`
- **Other events referring to it (7):** [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.3.md) (`STH_cheronite.3`), [`STH_cheronite.4`](https://www.stnewhorizons.org/ai/events/STH_cheronite.4.md), [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.6.md) (`STH_cheronite.6`), [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.7.md) (`STH_cheronite.7`), [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.8.md) (`STH_cheronite.8`), [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.9.md) (`STH_cheronite.9`), [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.10.md) (`STH_cheronite.10`)

## Flags set by this event

`reached_cheron`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
