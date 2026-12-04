# STH_ferengi_mechanics.901

- **Type:** Event
- **ID:** `STH_ferengi_mechanics.901`
- **Listed in:** [Events > STH_ferengi_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-ferengi-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.901](https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.901)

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
- Has Latinum: Amount: at least 250
- **For any country where:**
  - Valid Loan Target: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Valid Loan Target: **yes**
  - Remember this as target *"sth_ferengi_bankroll_target"*
- **If the following is true:**
  - Target "sth ferengi bankroll target" exists
- **Then do:**
  - Gain Latinum -250
  - Remember this as target *"sth_ferengi_bankroll_sender"*
  - **Target "sth ferengi bankroll target":**
    - Trigger event [STH_ferengi_mechanics.904](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.904.md) after 5 days
  - *Log: "FERENGI AI DEBUG: offered to bankroll a commercial partner"*

## Triggered By (1)

Events that fire this event:

- [`STH_ferengi_mechanics.900`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.900.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [A Ferengi Commercial Proposal](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.904.md) (`STH_ferengi_mechanics.904`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_ferengi_mechanics.900`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.900.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_ferengi_mechanics.900`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.900.md)
- depth 1: [`STH_ferengi_mechanics.901`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.901.md) <- **this event**
- depth 1: [`STH_ferengi_mechanics.902`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.902.md)
- depth 1: [`STH_ferengi_mechanics.903`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.903.md)
- depth 2: [A Ferengi Commercial Proposal](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.904.md) (`STH_ferengi_mechanics.904`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
