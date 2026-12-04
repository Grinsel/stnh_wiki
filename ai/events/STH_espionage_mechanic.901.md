# STH_espionage_mechanic.901

- **Type:** Event
- **ID:** `STH_espionage_mechanic.901`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.901](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.901)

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

- Target "sth intel battle recovery target" exists
- Target "sth intel battle recovery fleet" exists
- Target "sth intel battle recovery leader" exists
- **Target "sth intel battle recovery fleet":**
  - The leader exists
  - **The leader:**
    - Is Intel Leader: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Target "sth intel battle recovery fleet":**
    - **The leader:**
      - Has trait **Section 31 Operative** OR Has trait **Tal Shiar Operative** OR Has trait **Zhat Vash Operative** OR Has trait **Obsidian Order Operative**
- **Then do:**
  - **Add Intel Report:**
    - Category: Military
    - +2 Level
    - `days = 720`
    - Who: Event Target:Sth Intel Battle Recovery Target
  - **Add Intel Report:**
    - Category: Technology
    - +1 Level
    - `days = 720`
    - Who: Event Target:Sth Intel Battle Recovery Target
  - Gain Physics Research +75, Engineering Research +125
  - **Target "sth intel battle recovery fleet":**
    - **The leader:**
      - +100 Add Experience
- **Otherwise:**
  - **Add Intel Report:**
    - Category: Military
    - +1 Level
    - `days = 540`
    - Who: Event Target:Sth Intel Battle Recovery Target
  - Gain Engineering Research +75
  - **Target "sth intel battle recovery fleet":**
    - **The leader:**
      - +50 Add Experience

## Triggered By (1)

Events that fire this event:

- [`STH_espionage_mechanic.900`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.900.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_espionage_mechanic.900`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.900.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_espionage_mechanic.900`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.900.md)
- depth 1: [`STH_espionage_mechanic.901`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.901.md) <- **this event**
- depth 1: [Compromised Transponder](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.902.md) (`STH_espionage_mechanic.902`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
