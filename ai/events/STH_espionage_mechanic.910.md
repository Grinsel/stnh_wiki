# STH_espionage_mechanic.910

- **Type:** Event
- **ID:** `STH_espionage_mechanic.910`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.910](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.910)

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

- Target "sth intel operation target" exists
- Target "sth intel operation spynetwork" exists
- **Not:** Is the same as Target "sth intel operation target"
- **Not:** Country flag *"sth_intel_operation_synergy_cooldown"* is set
- **For any owned leader where:**
  - Is Intel Leader: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_intel_operation_synergy_cooldown"* (360 days)
- **If the following is true:**
  - **For any owned leader where:**
    - Has trait **Section 31 Operative** OR Has trait **Tal Shiar Operative** OR Has trait **Zhat Vash Operative** OR Has trait **Obsidian Order Operative**
- **Then do:**
  - **Pick a random owned leader:**
    - **Where:**
      - Has trait **Section 31 Operative** OR Has trait **Tal Shiar Operative** OR Has trait **Zhat Vash Operative** OR Has trait **Obsidian Order Operative**
    - Remember this as target *"sth_intel_operation_leader"*
- **Otherwise:**
  - **Pick a random owned leader:**
    - **Where:**
      - Is Intel Leader: **yes**
    - Remember this as target *"sth_intel_operation_leader"*
- **If the following is true:**
  - Target "sth intel operation leader" exists
  - **Target "sth intel operation leader":**
    - Has trait **Section 31 Operative** OR Has trait **Tal Shiar Operative** OR Has trait **Zhat Vash Operative** OR Has trait **Obsidian Order Operative**
  - **Not:** Country flag *"sth_intel_operation_prize_cooldown"* is set
- **Then do:**
  - **Randomly choose one of:**
    - **75:**
      - Trigger event [STH_espionage_mechanic.911](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.911.md)
    - **25:**
      - Trigger event [STH_espionage_mechanic.912](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.912.md)
- **Otherwise, if:**
  - **Not:** Country flag *"sth_intel_operation_prize_cooldown"* is set
- **Then do:**
  - **Randomly choose one of:**
    - **90:**
      - Trigger event [STH_espionage_mechanic.911](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.911.md)
    - **10:**
      - Trigger event [STH_espionage_mechanic.912](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.912.md)
- **Otherwise:**
  - Trigger event [STH_espionage_mechanic.911](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.911.md)

## Triggers (2)

Events this event fires:

- [`STH_espionage_mechanic.911`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.911.md) - from the event's own effects (not a specific option)
- [Clean Exit](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.912.md) (`STH_espionage_mechanic.912`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_espionage_mechanic.910`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.910.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_espionage_mechanic.910`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.910.md) <- **this event**
- depth 1: [`STH_espionage_mechanic.911`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.911.md)
- depth 1: [Clean Exit](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.912.md) (`STH_espionage_mechanic.912`)

## Flags set by this event

`sth_intel_operation_synergy_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
