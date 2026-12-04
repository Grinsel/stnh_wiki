# STH_gomtuu.7

- **Type:** Event
- **ID:** `STH_gomtuu.7`
- **Listed in:** [Events > STH_gomtuu](https://www.stnewhorizons.org/ai/events/groups/sth-gomtuu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.7](https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.7)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_gomtuu` (faction: generic, category: misc, 34 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_gomtuu_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Set leader flag *"gomtuu_leader"*
  - Remember this globally as target *"gomtuu_leader"*
- **Randomly choose one of:**
  - **60:**
    - **The owner:**
      - Trigger event [STH_gomtuu.8](https://www.stnewhorizons.org/ai/events/STH_gomtuu.8.md) after 5 days (random delay up to 3 days)
  - **40:**
    - **The owner:**
      - Trigger event [STH_gomtuu.9](https://www.stnewhorizons.org/ai/events/STH_gomtuu.9.md) after 5 days (random delay up to 3 days)

## Triggers (2)

Events this event fires:

- [Tin Man found safe](https://www.stnewhorizons.org/ai/events/STH_gomtuu.8.md) (`STH_gomtuu.8`) - from the event's own effects (not a specific option)
- [Tin Man found injured](https://www.stnewhorizons.org/ai/events/STH_gomtuu.9.md) (`STH_gomtuu.9`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md) <- **this event**
- depth 1: [Tin Man found safe](https://www.stnewhorizons.org/ai/events/STH_gomtuu.8.md) (`STH_gomtuu.8`)
- depth 1: [Tin Man found injured](https://www.stnewhorizons.org/ai/events/STH_gomtuu.9.md) (`STH_gomtuu.9`)
- depth 2: [Communication from Gomtuu](https://www.stnewhorizons.org/ai/events/STH_gomtuu.10.md) (`STH_gomtuu.10`)
- depth 2: [Gomtuu seeks revenge](https://www.stnewhorizons.org/ai/events/STH_gomtuu.19.md) (`STH_gomtuu.19`)
- depth 3: [Pirates spotted](https://www.stnewhorizons.org/ai/events/STH_gomtuu.11.md) (`STH_gomtuu.11`)
- depth 4: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_gomtuu.12.md) (`STH_gomtuu.12`)
- depth 5: [The Pirates Attack](https://www.stnewhorizons.org/ai/events/STH_gomtuu.13.md) (`STH_gomtuu.13`)
- depth 5: [Gomtuu under attack from Pirates](https://www.stnewhorizons.org/ai/events/STH_gomtuu.24.md) (`STH_gomtuu.24`)
- depth 4: [Gomtuu Returns](https://www.stnewhorizons.org/ai/events/STH_gomtuu.25.md) (`STH_gomtuu.25`)
- depth 4: [Gomtuu worshipping Pirates?](https://www.stnewhorizons.org/ai/events/STH_gomtuu.26.md) (`STH_gomtuu.26`)
- depth 5: [`STH_gomtuu.101`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.101.md)
- depth 3: [Pirates defeated](https://www.stnewhorizons.org/ai/events/STH_gomtuu.17.md) (`STH_gomtuu.17`)
- depth 3: [`STH_gomtuu.29`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.29.md)
- depth 4: [`STH_gomtuu.14`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.14.md)
- depth 4: [Gomtuu reaches out once more](https://www.stnewhorizons.org/ai/events/STH_gomtuu.18.md) (`STH_gomtuu.18`)
- depth 4: [Gomtuu departs unhappy](https://www.stnewhorizons.org/ai/events/STH_gomtuu.20.md) (`STH_gomtuu.20`)
- depth 4: [Gomtuu Defeats Pirates](https://www.stnewhorizons.org/ai/events/STH_gomtuu.30.md) (`STH_gomtuu.30`)
- depth 5: [\[gomtuu_leader.GetName\] & Gomtuu depart together](https://www.stnewhorizons.org/ai/events/STH_gomtuu.21.md) (`STH_gomtuu.21`)
- depth 5: [Gomtuu departs alone](https://www.stnewhorizons.org/ai/events/STH_gomtuu.22.md) (`STH_gomtuu.22`)
- depth 5: [Gomtuu departs alone](https://www.stnewhorizons.org/ai/events/STH_gomtuu.23.md) (`STH_gomtuu.23`)
- depth 5: [`STH_gomtuu.100`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.100.md)

## Flags set by this event

`gomtuu_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
