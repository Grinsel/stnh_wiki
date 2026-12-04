# Auction Failed!

- **Type:** Event
- **ID:** `STH_relic_hunters.6000`
- **Listed in:** [Events > STH_relic_hunters](groups/sth-relic-hunters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.6000](https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.6000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relic_hunters` (faction: generic, category: misc, 146 events)
- **Title:** Auction Failed! (text key `STH_relic_hunters.6000.title`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_smugglers_in_bar` ([image](https://www.stnewhorizons.org/pictures/smugglers_in_bar.webp))
- **Source file:** `STH_relic_hunters_mechanics.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

No bidder met the minumum bid for the relic, and so it has returned to our vaults.

**Condition** (this text is used if):

- **Not:** Target "STH relic hunters broker country" exists

## Description variant 2 of 2

No bidder met the minumum bid for the relic, and so it has returned to our vaults. The \[STH_relic_hunters_broker_country.GetName\] are somewhat miffed that the relic did not attract as much attention as they expected.

**Condition** (this text is used if):

- Target "STH relic hunters broker country" exists

## Options (2)

1. At least we recovered most of our expenses on this venture.
2. Unfortunate.

## Option 1 of 2: At least we recovered most of our expenses on this venture.

Button text key: `STH_relic_hunters.6000.unfortunate_recover`

### Shows if

The option is only shown if:

- **Not:** Target "STH relic hunters broker country" exists

### Effects

- Gain Latinum +4

## Option 2 of 2: Unfortunate.

Button text key: `STH_relic_hunters.6000.unfortunate`

### Shows if

The option is only shown if:

- Target "STH relic hunters broker country" exists

### Effects

- **Target "STH relic hunters broker country":**
  - Apply opinion modifier *"opinion_hosted_failed_auction"* towards Target "STH relic hunters selling country"

## Triggered By (26)

Events that fire this event:

- [`STH_relic_hunters.601`](STH_relic_hunters.601.md) - via its own effects (not a specific option)
- [`STH_relic_hunters.603`](STH_relic_hunters.603.md) - via its own effects (not a specific option)
- [`STH_relic_hunters.605`](STH_relic_hunters.605.md) - via its own effects (not a specific option)
- [`STH_relic_hunters.607`](STH_relic_hunters.607.md) - via its own effects (not a specific option)
- [`STH_relic_hunters.609`](STH_relic_hunters.609.md) - via its own effects (not a specific option)
- [`STH_relic_hunters.611`](STH_relic_hunters.611.md) - via its own effects (not a specific option)
- [`STH_relic_hunters.613`](STH_relic_hunters.613.md) - via its own effects (not a specific option)
- [`STH_relic_hunters.615`](STH_relic_hunters.615.md) - via its own effects (not a specific option)
- [`STH_relic_hunters.617`](STH_relic_hunters.617.md) - via its own effects (not a specific option)
- [`STH_relic_hunters.619`](STH_relic_hunters.619.md) - via its own effects (not a specific option)
- [`STH_relic_hunters.621`](STH_relic_hunters.621.md) - via its own effects (not a specific option)
- [`STH_relic_hunters.623`](STH_relic_hunters.623.md) - via its own effects (not a specific option)
- [`STH_relic_hunters.625`](STH_relic_hunters.625.md) - via its own effects (not a specific option)
- [`STH_relic_hunters.627`](STH_relic_hunters.627.md) - via its own effects (not a specific option)
- [`STH_relic_hunters.629`](STH_relic_hunters.629.md) - via its own effects (not a specific option)
- [`STH_relic_hunters.631`](STH_relic_hunters.631.md) - via its own effects (not a specific option)
- [`STH_relic_hunters.633`](STH_relic_hunters.633.md) - via its own effects (not a specific option)
- [`STH_relic_hunters.635`](STH_relic_hunters.635.md) - via its own effects (not a specific option)
- [`STH_relic_hunters.637`](STH_relic_hunters.637.md) - via its own effects (not a specific option)
- [`STH_relic_hunters.639`](STH_relic_hunters.639.md) - via its own effects (not a specific option)
- [`STH_relic_hunters.641`](STH_relic_hunters.641.md) - via its own effects (not a specific option)
- [`STH_relic_hunters.643`](STH_relic_hunters.643.md) - via its own effects (not a specific option)
- [`STH_relic_hunters.645`](STH_relic_hunters.645.md) - via its own effects (not a specific option)
- [`STH_relic_hunters.647`](STH_relic_hunters.647.md) - via its own effects (not a specific option)
- [`STH_relic_hunters.649`](STH_relic_hunters.649.md) - via its own effects (not a specific option)
- [`STH_relic_hunters.651`](STH_relic_hunters.651.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 54 events linked by triggering. Chain start: [Auctioning A Relic](STH_relic_hunters.600.md) (`STH_relic_hunters.600`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Auctioning A Relic](STH_relic_hunters.600.md) (`STH_relic_hunters.600`)
- depth 1: [`STH_relic_hunters.601`](STH_relic_hunters.601.md)
- depth 2: [Auction Failed!](STH_relic_hunters.6000.md) (`STH_relic_hunters.6000`) <- **this event**

---

[Events index](index.md) | [All areas](../index.md)
