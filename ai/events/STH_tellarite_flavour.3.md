# The Debate

- **Type:** Event
- **ID:** `STH_tellarite_flavour.3`
- **Listed in:** [Events > STH_tellarite_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-tellarite-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tellarite_flavour&selectedEvent=STH_tellarite_flavour.3](https://www.stnewhorizons.org/events.html?namespace=STH_tellarite_flavour&selectedEvent=STH_tellarite_flavour.3)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_tellarite_flavour` (faction: generic, category: misc, 7 events)
- **Title:** The Debate (text key `STH_tellarite_flavour.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_tellariteCaptain` ([image](https://www.stnewhorizons.org/pictures/tellariteCaptain.webp))
- **Source file:** `STH_tellarite_flavour_events.txt`

## Description

A week has passed and the computer simulation has provided the result. The Science Officer holds a pad while addressing the bridge.

'The program shows both sides have valid arguments, but the majority of the data does not support the Captain's position.'

Reluctantly accepting defeat, Captain \[officer.GetName\] allows the crew to reflect on the debate before ordering all back to their stations.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"officer"*
  - Set leader flag *"hadDebate"*

## Options (1)

1. A good debate is it's own reward.

## Option 1 of 1: A good debate is it's own reward.

Button text key: `STH_tellarite_flavour.3.a`

### Effects

- **The leader:**
  - Gain trait: **Adaptable**
- **The owner:**
  - Small Fixed Influence Reward: **yes**
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 12`
    - `min = 250`
    - `max = 100000`

## Triggered By (1)

Events that fire this event:

- [The Debate](https://www.stnewhorizons.org/ai/events/STH_tellarite_flavour.1.md) (`STH_tellarite_flavour.1`) - via option 1 "This will settle it!"

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [The Debate](https://www.stnewhorizons.org/ai/events/STH_tellarite_flavour.1.md) (`STH_tellarite_flavour.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Debate](https://www.stnewhorizons.org/ai/events/STH_tellarite_flavour.1.md) (`STH_tellarite_flavour.1`)
- depth 1: [`STH_tellarite_flavour.0`](https://www.stnewhorizons.org/ai/events/STH_tellarite_flavour.0.md)
- depth 1: [The Debate](https://www.stnewhorizons.org/ai/events/STH_tellarite_flavour.2.md) (`STH_tellarite_flavour.2`)
- depth 1: [The Debate](https://www.stnewhorizons.org/ai/events/STH_tellarite_flavour.3.md) (`STH_tellarite_flavour.3`) <- **this event**

## Flags set by this event

`hadDebate`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
