# STH_ferengi_mechanics.900

- **Type:** Event
- **ID:** `STH_ferengi_mechanics.900`
- **Listed in:** [Events > STH_ferengi_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-ferengi-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.900](https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.900)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_ferengi_mechanics` (faction: ferengi, category: misc, 27 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_ferengi_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Is AI-controlled
- Country flag *"ferengi_alliance"* is set
- Country type is **Fail text**
- **Not:** Country flag *"sth_ferengi_commercial_support_recent"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_ferengi_commercial_support_recent"* (360 days)
- **If the following is true:**
  - Has Latinum: Amount: at least 250
  - **For any country where:**
    - Valid Loan Target: **yes**
- **Then do:**
  - Trigger event [STH_ferengi_mechanics.901](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.901.md)
- **If the following is true:**
  - Is at war
  - Has Latinum: Amount: at least 400
  - **Not:** Country flag *"sth_ferengi_escape_clause_recent"* is set
- **Then do:**
  - Trigger event [STH_ferengi_mechanics.902](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.902.md)
- **If the following is true:**
  - Is at war
  - Has Latinum: Amount: at least 300
  - **Not:** Country flag *"sth_ferengi_privateer_contracts_recent"* is set
- **Then do:**
  - Trigger event [STH_ferengi_mechanics.903](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.903.md)

## Triggers (3)

Events this event fires:

- [`STH_ferengi_mechanics.901`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.901.md) - from the event's own effects (not a specific option)
- [`STH_ferengi_mechanics.902`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.902.md) - from the event's own effects (not a specific option)
- [`STH_ferengi_mechanics.903`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.903.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_ferengi_mechanics.900`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.900.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_ferengi_mechanics.900`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.900.md) <- **this event**
- depth 1: [`STH_ferengi_mechanics.901`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.901.md)
- depth 1: [`STH_ferengi_mechanics.902`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.902.md)
- depth 1: [`STH_ferengi_mechanics.903`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.903.md)
- depth 2: [A Ferengi Commercial Proposal](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.904.md) (`STH_ferengi_mechanics.904`)

## Flags set by this event

`sth_ferengi_commercial_support_recent`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
