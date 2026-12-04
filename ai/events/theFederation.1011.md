# theFederation.1011

- **Type:** Event
- **ID:** `theFederation.1011`
- **Listed in:** [Events > theFederation](groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1011](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1011)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- **For any owned planet where:**
  - Free housing: more than 0

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remember this as target *"transferCountry"*
  - **Random Owned Pop Group:**
    - Remember this as target *"fedPop"*
- **If the following is true:**
  - **The source:**
    - Country flag *"baku_community"* is set
- **Then do:**
  - Trigger event [STH_relics_flavour.1002](STH_relics_flavour.1002.md) after 14 days
- **If the following is true:**
  - **The source:**
    - Country flag *"risian_hedony"* is set
- **Then do:**
  - Trigger event [STH_relics_flavour.902](STH_relics_flavour.902.md) after 14 days
- **If the following is true:**
  - **The source:**
    - Country flag *"xahean_council"* is set
- **Then do:**
  - Trigger event [STH_relics_flavour.952](STH_relics_flavour.952.md) after 14 days
- **If the following is true:**
  - **The source:**
    - Country flag *"ferengi_alliance"* is set
- **Then do:**
  - Trigger event [theFederation.1500](theFederation.1500.md) after 1 days
- **If the following is true:**
  - **The source:**
    - Country flag *"bajoran_republic"* is set
- **Then do:**
  - Trigger event [theFederation.1501](theFederation.1501.md) after 1 days
- **If the following is true:**
  - **The source:**
    - Country flag *"trill_republic"* is set
- **Then do:**
  - Trigger event [theFederation.1502](theFederation.1502.md) after 1 days
- ***Behind the scenes:***
  - **The capital planet:**
    - **Resettle Pop Group:**
      - $CURRENT$: Event Target:FedPop
      - planet: This
      - +0.01 PERCENTAGE

## Triggers (6)

Events this event fires:

- [Risian Gift](STH_relics_flavour.902.md) (`STH_relics_flavour.902`) - from the event's own effects (not a specific option)
- [Xahean Ingenuity](STH_relics_flavour.952.md) (`STH_relics_flavour.952`) - from the event's own effects (not a specific option)
- [Metaphasic Particles Collector](STH_relics_flavour.1002.md) (`STH_relics_flavour.1002`) - from the event's own effects (not a specific option)
- [`theFederation.1500`](theFederation.1500.md) - from the event's own effects (not a specific option)
- [`theFederation.1501`](theFederation.1501.md) - from the event's own effects (not a specific option)
- [`theFederation.1502`](theFederation.1502.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Time to join the Federation](theFederation.117.md) (`theFederation.117`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to join the Federation](theFederation.117.md) (`theFederation.117`)
- depth 1: [\[From.GetName\] Rejects the \[Root.GetName\]](theFederation.119.md) (`theFederation.119`)
- depth 2: [Time to join the Federation](theFederation.1170.md) (`theFederation.1170`)
- depth 3: [\[From.GetName\] Joins the \[Root.GetName\]](theFederation.1171.md) (`theFederation.1171`)
- depth 4: [Federation Membership](STH_observation.600.md) (`STH_observation.600`)
- depth 5: [The United Federation of Planets](theFederation.1010.md) (`theFederation.1010`)
- depth 6: [Metaphasic Particles Collector](STH_relics_flavour.1002.md) (`STH_relics_flavour.1002`)
- depth 7: [`theFederation.1011`](theFederation.1011.md) <- **this event**

---

[Events index](index.md) | [All areas](../index.md)
