# System Successfully Captured

- **Type:** Event
- **ID:** `STH_war.104`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.104](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.104)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** System Successfully Captured (text key `STH_war.104.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_standoff` ([image](https://www.stnewhorizons.org/pictures/standoff.webp))
- **Source file:** `STH_war_events.txt`

## Description

We have successfully captured the targeted system, we have managed to obtain a large amount of alloys that appear to have been salvaged from our own ships lost during the war, these will add to our stockpile and will aid our war efforts putting a serious dent in our foes own resources.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_war_system_complete"* (35 days)

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_war.104.a`

### Effects

- **The owner:**
  - Gain Influence +200, Alloys +1000
- ***Behind the scenes:***
  - Trigger event [STH_war.106](https://www.stnewhorizons.org/ai/events/STH_war.106.md) after 30 days
- End event chain: *"war_system_invasion_chain"*

### Triggers events

- [System Successfully Invaded](https://www.stnewhorizons.org/ai/events/STH_war.106.md) (`STH_war.106`)

## Triggered By (1)

Events that fire this event:

- [`STH_war.101`](https://www.stnewhorizons.org/ai/events/STH_war.101.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [System Successfully Invaded](https://www.stnewhorizons.org/ai/events/STH_war.106.md) (`STH_war.106`) - from option 1

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`STH_war.101`](https://www.stnewhorizons.org/ai/events/STH_war.101.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_war.101`](https://www.stnewhorizons.org/ai/events/STH_war.101.md)
- depth 1: [System Successfully Captured](https://www.stnewhorizons.org/ai/events/STH_war.102.md) (`STH_war.102`)
- depth 1: [System Successfully Captured](https://www.stnewhorizons.org/ai/events/STH_war.103.md) (`STH_war.103`)
- depth 1: [System Successfully Captured](https://www.stnewhorizons.org/ai/events/STH_war.104.md) (`STH_war.104`) <- **this event**
- depth 1: [System Successfully Captured](https://www.stnewhorizons.org/ai/events/STH_war.105.md) (`STH_war.105`)
- depth 2: [System Successfully Invaded](https://www.stnewhorizons.org/ai/events/STH_war.106.md) (`STH_war.106`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `war_system_invasion_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_spaceBattle3`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (6):** [System targeted for hostile takeover](https://www.stnewhorizons.org/ai/events/STH_war.100.md) (`STH_war.100`), [System Successfully Captured](https://www.stnewhorizons.org/ai/events/STH_war.102.md) (`STH_war.102`), [System Successfully Captured](https://www.stnewhorizons.org/ai/events/STH_war.103.md) (`STH_war.103`), [System Successfully Captured](https://www.stnewhorizons.org/ai/events/STH_war.105.md) (`STH_war.105`), [System Successfully Invaded](https://www.stnewhorizons.org/ai/events/STH_war.106.md) (`STH_war.106`), [`STH_war.998`](https://www.stnewhorizons.org/ai/events/STH_war.998.md)

## Flags set by this event

`sth_war_system_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
