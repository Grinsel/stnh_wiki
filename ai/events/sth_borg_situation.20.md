# sth_borg_situation.20

- **Type:** Event
- **ID:** `sth_borg_situation.20`
- **Listed in:** [Events > sth_borg_situation](https://www.stnewhorizons.org/ai/events/groups/sth-borg-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_borg_situation&selectedEvent=sth_borg_situation.20](https://www.stnewhorizons.org/events.html?namespace=sth_borg_situation&selectedEvent=sth_borg_situation.20)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `sth_borg_situation` (faction: borg, category: misc, 15 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_situation_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is an Assimilator empire
  - **For any owned ship where:**
    - Ship flag *"marked_for_assimilation"* is set
    - **Not:** Ship flag *"marked_assimilation_delay"* is set
    - Is In Combat: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Pick a random owned ship:**
    - **Where:**
      - Ship flag *"marked_for_assimilation"* is set
      - **Not:** Ship flag *"marked_assimilation_delay"* is set
      - Is In Combat: **no**
    - Remember this as target *"borg_invaded_ship"*
  - Trigger event [STH_borg.6001](https://www.stnewhorizons.org/ai/events/STH_borg.6001.md)

## Triggers (1)

Events this event fires:

- [Hostile vessel captured](https://www.stnewhorizons.org/ai/events/STH_borg.6001.md) (`STH_borg.6001`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [`sth_borg_situation.20`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.20.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_borg_situation.20`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.20.md) <- **this event**
- depth 1: [Hostile vessel captured](https://www.stnewhorizons.org/ai/events/STH_borg.6001.md) (`STH_borg.6001`)
- depth 2: [Vessel has been assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.6002.md) (`STH_borg.6002`)
- depth 2: [Vessel has been assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.60020.md) (`STH_borg.60020`)
- depth 2: [Vessel has been assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.60021.md) (`STH_borg.60021`)
- depth 2: [`STH_borg.6009`](https://www.stnewhorizons.org/ai/events/STH_borg.6009.md)
- depth 3: [Cube ready for deployment](https://www.stnewhorizons.org/ai/events/STH_borg.6004.md) (`STH_borg.6004`)
- depth 2: [\[This.GetName\] Under Assimilation](https://www.stnewhorizons.org/ai/events/STH_borg.7051.md) (`STH_borg.7051`)
- depth 3: [`STH_borg.7050`](https://www.stnewhorizons.org/ai/events/STH_borg.7050.md)
- depth 3: [\[This.GetName\] Destroyed](https://www.stnewhorizons.org/ai/events/STH_borg.7052.md) (`STH_borg.7052`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
