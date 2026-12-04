# \[This.GetName\] Under Assimilation

- **Type:** Event
- **ID:** `STH_borg.7051`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.7051](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.7051)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** \[This.GetName\] Under Assimilation (text key `STH_borg.7051.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_assimilationShip2` ([image](https://www.stnewhorizons.org/pictures/assimilation2.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

Assimilation Units have breached the defences of ship designate \[This.GetName\], primary assimilation objective engaged, drones will attempt to gain control of vessels primary systems.

Secondary Obective Begin assimilation of ships organic element.

## Trigger Conditions

The event can only fire if:

- Ship flag *"borg_invaded_ship"* is set

## Options (1)

1. Engage Assimilation Directive.

## Option 1 of 1: Engage Assimilation Directive.

Button text key: `STH_borg.7051.a`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_borg.6001](https://www.stnewhorizons.org/ai/events/STH_borg.6001.md) after 15 days
  - **Randomly choose one of:**
    - **60:**
      - Set ship flag *"marked_for_disassembly"*
      - **Set Timed Ship Flag:**
        - Flag: Marked Disassembly Delay
        - `days = 25`
    - **40:**
      - Set ship flag *"marked_for_assimilation"*
      - **Set Timed Ship Flag:**
        - Flag: Marked Assimilation Delay
        - `days = 25`
    - **20:**
      - Trigger event [STH_borg.7052](https://www.stnewhorizons.org/ai/events/STH_borg.7052.md) after 4 days

### Triggers events

- [Hostile vessel captured](https://www.stnewhorizons.org/ai/events/STH_borg.6001.md) (`STH_borg.6001`)
- [\[This.GetName\] Destroyed](https://www.stnewhorizons.org/ai/events/STH_borg.7052.md) (`STH_borg.7052`)

### Flags set

`marked_assimilation_delay`, `marked_disassembly_delay`, `marked_for_assimilation`, `marked_for_disassembly`

## Triggered By (1)

Events that fire this event:

- [`STH_borg.7050`](https://www.stnewhorizons.org/ai/events/STH_borg.7050.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Hostile vessel captured](https://www.stnewhorizons.org/ai/events/STH_borg.6001.md) (`STH_borg.6001`) - from option 1
- [\[This.GetName\] Destroyed](https://www.stnewhorizons.org/ai/events/STH_borg.7052.md) (`STH_borg.7052`) - from option 1

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [`sth_borg_situation.20`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.20.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_borg_situation.20`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.20.md)
- depth 1: [Hostile vessel captured](https://www.stnewhorizons.org/ai/events/STH_borg.6001.md) (`STH_borg.6001`)
- depth 2: [Vessel has been assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.6002.md) (`STH_borg.6002`)
- depth 2: [Vessel has been assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.60020.md) (`STH_borg.60020`)
- depth 2: [Vessel has been assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.60021.md) (`STH_borg.60021`)
- depth 2: [`STH_borg.6009`](https://www.stnewhorizons.org/ai/events/STH_borg.6009.md)
- depth 3: [Cube ready for deployment](https://www.stnewhorizons.org/ai/events/STH_borg.6004.md) (`STH_borg.6004`)
- depth 2: [\[This.GetName\] Under Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.7051.md) (`STH_borg.7051`) <- **this event**
- depth 3: [`STH_borg.7050`](https://www.stnewhorizons.org/ai/events/STH_borg.7050.md)
- depth 3: [\[This.GetName\] Destroyed](https://www.stnewhorizons.org/ai/events/STH_borg.7052.md) (`STH_borg.7052`)

## Flags set by this event

`marked_assimilation_delay`, `marked_disassembly_delay`, `marked_for_assimilation`, `marked_for_disassembly`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
