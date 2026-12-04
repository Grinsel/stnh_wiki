# Three Year Mission 1: Distress Call

- **Type:** Event
- **ID:** `STH_expedition_1.26`
- **Listed in:** [Events > STH_expedition_1](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.26](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.26)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_1` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 1: Distress Call (text key `STH_expedition.26.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_spaceBackground` ([image](https://www.stnewhorizons.org/pictures/spaceBackground.webp))
- **Source file:** `STH_expedition_events_1.txt`

## Description

Arriving at the source of the distress call near the team has come across a passenger transport in trouble.

Answering the hail, the \[Root.Owner.GetCaptainTitle\] of the freighter appears disheveled and injured.

'Thank you for answering our distress call, \[Root.Owner.GetCaptainTitle\]. We're carrying passengers on a tour of the system but our warp drive was damaged in an Ion storm.'

An engineering team dispatched to the vessel is quickly able to repair the ship's engines.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_leader_1"* is set
  - Remember this as target *"sth_expedition_leader_1"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_ship_1"* is set
  - Remember this as target *"sth_expedition_ship_1"*

## Options (1)

1. Continue the mission.

## Option 1 of 1: Continue the mission.

Button text key: `STH_expedition.26.a`

### Effects

- **Add Stored Research:**
  - Type: Physics
  - `amount = 55`
- **Target "sth expedition leader 1":**
  - +200 Add Experience

## Triggered By (1)

Events that fire this event:

- [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_1.25.md) (`STH_expedition_1.25`) - via option 1 "Dispatch a rescue mission."

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_1.25.md) (`STH_expedition_1.25`)
- depth 2: [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_1.26.md) (`STH_expedition_1.26`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
