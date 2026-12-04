# Enemy Codes Changed

- **Type:** Event
- **ID:** `STH_war.4`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.4](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** Enemy Codes Changed (text key `STH_war.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_spaceBattle3` ([image](https://www.stnewhorizons.org/pictures/spaceBattle3.webp))
- **Source file:** `STH_war_events.txt`

## Description

It appears the enemy has now changed their codes, the fleet information we had is now no longer relevant.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- End event chain: *"war_planetary_invasion_chain"*
- Clear Global Event Target: War Target Ship1 Saved
- Clear Global Event Target: War Target Ship2 Saved
- Clear Global Event Target: War Target Ship3 Saved
- Clear Global Event Target: War Target Planet Saved
- Clear Global Event Target: War Target Saved
- Remove Point Of Interest: Sth War Scanned Ships 1
- Remove Point Of Interest: Sth War Scanned Ships 2
- Remove Point Of Interest: Sth War Scanned Ships 3
- Remove country flag *"war_target_2"*
- Set country flag *"sth_war_planet_completed"* (360 days)

## Options (1)

1. OK.

## Option 1 of 1: OK.

Button text key: `STH_war.4.a`

## Triggered By (1)

Events that fire this event:

- [Strategic Target Identified](https://www.stnewhorizons.org/ai/events/STH_war.3.md) (`STH_war.3`) - via option 1 "Lock onto the targets."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Planet Invasion Successful](https://www.stnewhorizons.org/ai/events/STH_war.2.md) (`STH_war.2`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Planet Invasion Successful](https://www.stnewhorizons.org/ai/events/STH_war.2.md) (`STH_war.2`)
- depth 1: [Strategic Target Identified](https://www.stnewhorizons.org/ai/events/STH_war.3.md) (`STH_war.3`)
- depth 2: [Enemy Codes Changed](https://www.stnewhorizons.org/ai/events/STH_war.4.md) (`STH_war.4`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `war_planetary_invasion_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_groundBattle1`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (3):** [Incoming Tactical Information](https://www.stnewhorizons.org/ai/events/STH_war.1.md) (`STH_war.1`), [Strategic Target Identified](https://www.stnewhorizons.org/ai/events/STH_war.3.md) (`STH_war.3`), [`STH_war.998`](https://www.stnewhorizons.org/ai/events/STH_war.998.md)

## Flags set by this event

`sth_war_planet_completed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
