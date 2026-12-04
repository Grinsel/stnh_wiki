# STH_klingon_mechanics_new.90

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.90`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.90](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.90)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_mechanics2.txt`

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Is Great House Country: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Country flag *"factionCountryEngaged"* is set
  - Remove country flag *"factionCountryEngaged"*
- **The source:**
  - **If the following is true:**
    - Country type is **Great House**
  - **Then do:**
    - Set country flag *"factionCountryEngaged"* (1 days)
- **If the following is true:**
  - Country flag *"klingon_empire"* is set
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - Trigger event [STH_klingon_mechanics_new.100](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md)
- **If the following is true:**
  - **Not:** Country flag *"klingon_empire"* is set
- **Then do:**
  - Trigger event [STH_klingon_mechanics_new.300](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.300.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_custom_diplomacy`

## Triggers (2)

Events this event fires:

- [The \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md) (`STH_klingon_mechanics_new.100`) - from the event's own effects (not a specific option)
- [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.300.md) (`STH_klingon_mechanics_new.300`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 46 events linked by triggering. Chain start: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`)
- depth 1: [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)
- depth 2: [Planet Administration](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.101.md) (`STH_klingon_mechanics_new.101`)
- depth 3: [The \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.100.md) (`STH_klingon_mechanics_new.100`)
- depth 4: [`STH_klingon_mechanics_new.90`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.90.md) <- **this event**

## Flags set by this event

`factionCountryEngaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
