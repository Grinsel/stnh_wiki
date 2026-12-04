# STH_fix.1001

- **Type:** Event
- **ID:** `STH_fix.1001`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.1001](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.1001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fix` (faction: generic, category: misc, 241 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_fixes.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"cardassian_union"* is set
- **Not:** Country flag *"sth_cardassian_great_drought_resolved"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_cardassian_great_drought_started"*
- Trigger event [STH_cardassian_flavour.31](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.31.md) after 1 days
- *Log: "STH FIX: manually started Cardassian Great Drought"*

## Triggers (1)

Events this event fires:

- [The Great Drought](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.31.md) (`STH_cardassian_flavour.31`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_cardassian_flavour.30`](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.30.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_cardassian_flavour.30`](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.30.md)
- depth 1: [The Great Drought](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.31.md) (`STH_cardassian_flavour.31`)
- depth 2: [`STH_fix.1001`](https://www.stnewhorizons.org/ai/events/STH_fix.1001.md) <- **this event**

## Flags set by this event

`sth_cardassian_great_drought_started`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
