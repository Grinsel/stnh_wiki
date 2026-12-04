# STH_ferengi_mechanics.903

- **Type:** Event
- **ID:** `STH_ferengi_mechanics.903`
- **Listed in:** [Events > STH_ferengi_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-ferengi-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.903](https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.903)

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
- Is at war
- Has Latinum: Amount: at least 300
- **Not:** Country flag *"sth_ferengi_privateer_contracts_recent"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_ferengi_privateer_contracts_recent"* (1080 days)
- Gain Latinum -300
- Apply modifier **"Privateer Contract Reserves"** for 1080 days
- *Log: "FERENGI AI DEBUG: activated privateer contract reserves"*

## Triggered By (1)

Events that fire this event:

- [`STH_ferengi_mechanics.900`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.900.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_ferengi_mechanics.900`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.900.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_ferengi_mechanics.900`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.900.md)
- depth 1: [`STH_ferengi_mechanics.901`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.901.md)
- depth 1: [`STH_ferengi_mechanics.902`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.902.md)
- depth 1: [`STH_ferengi_mechanics.903`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.903.md) <- **this event**
- depth 2: [A Ferengi Commercial Proposal](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.904.md) (`STH_ferengi_mechanics.904`)

## Flags set by this event

`sth_ferengi_privateer_contracts_recent`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
