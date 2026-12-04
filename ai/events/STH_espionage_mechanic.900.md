# STH_espionage_mechanic.900

- **Type:** Event
- **ID:** `STH_espionage_mechanic.900`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.900](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.900)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_espionage_mechanic.txt`

## Trigger Conditions

The event can only fire if:

- The source exists
- The source's source exists
- **Not:** Is the same as The source
- **Not:** Country flag *"sth_intel_battle_recovery_cooldown"* is set
- **The source's source:**
  - The leader exists
  - **The leader:**
    - Is Intel Leader: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_intel_battle_recovery_cooldown"* (180 days)
- **The source:**
  - Remember this as target *"sth_intel_battle_recovery_target"*
- **The source's source:**
  - Remember this as target *"sth_intel_battle_recovery_fleet"*
  - **The leader:**
    - Remember this as target *"sth_intel_battle_recovery_leader"*
- **If the following is true:**
  - **Not:** Country flag *"sth_intel_covert_prize_cooldown"* is set
  - **The source's source:**
    - **The leader:**
      - Has trait **Section 31 Operative** OR Has trait **Tal Shiar Operative** OR Has trait **Zhat Vash Operative** OR Has trait **Obsidian Order Operative**
- **Then do:**
  - **Randomly choose one of:**
    - **75:**
      - Trigger event [STH_espionage_mechanic.901](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.901.md)
    - **25:**
      - Trigger event [STH_espionage_mechanic.902](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.902.md)
- **Otherwise, if:**
  - **Not:** Country flag *"sth_intel_covert_prize_cooldown"* is set
- **Then do:**
  - **Randomly choose one of:**
    - **90:**
      - Trigger event [STH_espionage_mechanic.901](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.901.md)
    - **10:**
      - Trigger event [STH_espionage_mechanic.902](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.902.md)
- **Otherwise:**
  - Trigger event [STH_espionage_mechanic.901](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.901.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_space_battle_won`

## Triggers (2)

Events this event fires:

- [`STH_espionage_mechanic.901`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.901.md) - from the event's own effects (not a specific option)
- [Compromised Transponder](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.902.md) (`STH_espionage_mechanic.902`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_espionage_mechanic.900`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.900.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_espionage_mechanic.900`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.900.md) <- **this event**
- depth 1: [`STH_espionage_mechanic.901`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.901.md)
- depth 1: [Compromised Transponder](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.902.md) (`STH_espionage_mechanic.902`)

## Flags set by this event

`sth_intel_battle_recovery_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
