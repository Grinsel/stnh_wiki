# STH_borg.7003

- **Type:** Event
- **ID:** `STH_borg.7003`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.7003](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.7003)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_mechanics_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Borg Empire: **yes**
- Is an Assimilator empire
- **For any owned ship where:**
  - Ship flag *"marked_for_disassembly"* is set
  - **Not:** Ship flag *"marked_disassembly_delay"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Owned Ship:**
  - **Where:**
    - Ship flag *"marked_for_disassembly"* is set
    - **Not:** Ship flag *"marked_disassembly_delay"* is set
  - **If the following is true:**
    - Is Large Ship Size: **yes**
  - **Then do:**
    - **The owner:**
      - Gain Alloys +500, Dilithium +150, Trained Officers +200
      - **Gain monthly resources (scaled):**
        - Resource: Engineering Research
        - `value = 1`
        - `min = 1000`
        - `max = 1000`
  - **Otherwise, if:**
    - Is Medium Ship Size: **yes**
  - **Then do:**
    - **The owner:**
      - Gain Alloys +250, Dilithium +75, Trained Officers +100
      - **Gain monthly resources (scaled):**
        - Resource: Engineering Research
        - `value = 1`
        - `min = 500`
        - `max = 500`
  - **Otherwise:**
    - **The owner:**
      - Gain Alloys +100, Dilithium +25, Trained Officers +50
      - **Gain monthly resources (scaled):**
        - Resource: Engineering Research
        - `value = 1`
        - `min = 200`
        - `max = 200`
  - Delete Ship: This
- Trigger event [STH_borg.7010](https://www.stnewhorizons.org/ai/events/STH_borg.7010.md) after 1 days

## Triggered By (1)

Events that fire this event:

- [\[borg_invaded_fleet.GetName\] has been lost to the Borg](https://www.stnewhorizons.org/ai/events/STH_borg.7002.md) (`STH_borg.7002`) - via option 1 "This is a tragedy."

## Triggers (1)

Events this event fires:

- [Captured Vessels Repurposed](https://www.stnewhorizons.org/ai/events/STH_borg.7010.md) (`STH_borg.7010`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Fleet compromised by Borg drones](https://www.stnewhorizons.org/ai/events/STH_borg.7001.md) (`STH_borg.7001`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Fleet compromised by Borg drones](https://www.stnewhorizons.org/ai/events/STH_borg.7001.md) (`STH_borg.7001`)
- depth 1: [\[borg_invaded_fleet.GetName\] has been lost to the Borg](https://www.stnewhorizons.org/ai/events/STH_borg.7002.md) (`STH_borg.7002`)
- depth 1: [Fleet repelled Borg invasion](https://www.stnewhorizons.org/ai/events/STH_borg.7004.md) (`STH_borg.7004`)
- depth 1: [\[borg_invaded_fleet.GetName\] ship destroyed](https://www.stnewhorizons.org/ai/events/STH_borg.7005.md) (`STH_borg.7005`)
- depth 1: [Assimilation Protocol Engaged](https://www.stnewhorizons.org/ai/events/STH_borg.7006.md) (`STH_borg.7006`)
- depth 2: [`STH_borg.7003`](https://www.stnewhorizons.org/ai/events/STH_borg.7003.md) <- **this event**
- depth 2: [Fleet Secured](https://www.stnewhorizons.org/ai/events/STH_borg.7009.md) (`STH_borg.7009`)
- depth 2: [`STH_borg.6155`](https://www.stnewhorizons.org/ai/events/STH_borg.6155.md)
- depth 2: [Assimilation Attempt Failed](https://www.stnewhorizons.org/ai/events/STH_borg.7008.md) (`STH_borg.7008`)
- depth 3: [Captured Vessels Repurposed](https://www.stnewhorizons.org/ai/events/STH_borg.7010.md) (`STH_borg.7010`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
