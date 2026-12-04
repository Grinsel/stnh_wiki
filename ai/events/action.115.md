# Galactic Market

- **Type:** Event
- **ID:** `action.115`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.115](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.115)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** Galactic Market (text key `action.106.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_financial_instruments` ([image](https://www.stnewhorizons.org/pictures/financial_instruments.webp))
- **Source file:** `on_action_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Through our newly-established contacts, we have gained access to a galactic marketplace for the purchase and sale of resources. This will surely be a great boon to the \[Root.GetAdj\] economy.

**Condition** (this text is used if):

- Is not Xenophobe

## Description variant 2 of 2

We have learned of a galactic marketplace for the trade of alien goods, established by the loathsome xenos. While we are naturally reluctant to take part in this exchange, the option is now available to us.

**Condition** (this text is used if):

- Is Xenophobe

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"has_market_access"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Enable Galactic Market: **yes**
- Set country flag *"has_market_access"*

## Options (1)

1. OK

## Option 1 of 1: OK

Button text key: `OK`

## Triggered By (1)

Events that fire this event:

- [`action.110`](https://www.stnewhorizons.org/ai/events/action.110.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`action.110`](https://www.stnewhorizons.org/ai/events/action.110.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`action.110`](https://www.stnewhorizons.org/ai/events/action.110.md)
- depth 1: [Galactic Market](https://www.stnewhorizons.org/ai/events/action.115.md) (`action.115`) <- **this event**

## Flags set by this event

`has_market_access`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
