# A Ferengi Commercial Proposal

- **Type:** Event
- **ID:** `STH_ferengi_mechanics.904`
- **Listed in:** [Events > STH_ferengi_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-ferengi-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.904](https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.904)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_ferengi_mechanics` (faction: ferengi, category: misc, 27 events)
- **Title:** A Ferengi Commercial Proposal (text key `STH_ferengi_mechanics.904.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `sth_GFX_evt_ferengiCommerceAuthority` ([image](https://www.stnewhorizons.org/pictures/ferengiCommerceAuthority.webp))
- **Source file:** `STH_ferengi_mechanics.txt`

## Description

Representatives of the Ferengi Commerce Authority have contacted us with what they describe as a mutually profitable stabilisation package. The proposal includes immediate material support, favourable credit arrangements, and a number of small contractual clauses that are apparently 'standard practice under the Rules of Acquisition'.

Accepting the offer would provide useful resources and improve relations with the Ferengi Alliance, though it is unlikely they are acting from pure generosity.

## Trigger Conditions

The event can only fire if:

- The source exists
- **The source:**
  - Country flag *"ferengi_alliance"* is set
  - Country type is **Fail text**
- **Not:** Is the same as The source

## Options (2)

1. Accept the Ferengi offer.
2. Decline their contract.

## Option 1 of 2: Accept the Ferengi offer.

Button text key: `STH_ferengi_mechanics.904.a`

### Effects

- **Response text:** Excellent. A mutually profitable arrangement, and therefore the best kind.
- Gain Energy Credits +500, Minerals +250
- Apply opinion modifier *"opinion_trade_gift"* towards The source
- **The source:**
  - Apply modifier **"Bankrolled Commercial Contacts"** for 1800 days
  - *Log: "FERENGI AI DEBUG: commercial bankroll offer accepted"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 85`
- **Blocked** if
  - Is at war
  - **The source:**
    - Is Hostile: Root
- **Less likely (x0.5)** if Has **Fanatic Xenophobe** ethic
- **More likely (x2)** if
  - Has Energy Credits: Amount: fewer than 1000

## Option 2 of 2: Decline their contract.

Button text key: `STH_ferengi_mechanics.904.b`

### Effects

- **Response text:** A shame. We will file the appropriate disappointment surcharge.
- **The source:**
  - Gain Latinum +150
  - *Log: "FERENGI AI DEBUG: commercial bankroll offer refused"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 15`
- **More likely (x3)** if Has **Fanatic Xenophobe** ethic
- **Less likely (x0.5)** if
  - Has Energy Credits: Amount: fewer than 1000

## Triggered By (1)

Events that fire this event:

- [`STH_ferengi_mechanics.901`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.901.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_ferengi_mechanics.900`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.900.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_ferengi_mechanics.900`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.900.md)
- depth 1: [`STH_ferengi_mechanics.901`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.901.md)
- depth 1: [`STH_ferengi_mechanics.902`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.902.md)
- depth 1: [`STH_ferengi_mechanics.903`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.903.md)
- depth 2: [A Ferengi Commercial Proposal](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.904.md) (`STH_ferengi_mechanics.904`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
