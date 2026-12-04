# The United Federation of Planets

- **Type:** Event
- **ID:** `theFederation.1010`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1010](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1010)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** The United Federation of Planets (text key `theFederation.1010.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description

With the accession of \[From.Capital.GetName\] into the Federation, many \[From.GetSpeciesNamePlural\] look to brave new worlds to experience life in the Federation.

Whilst the conditions may be different from what they are used to on their homeworld, many of these pioneering \[From.GetSpeciesNamePlural\] are taking the first steps from their world onto our own.

What shall we do with those who wish to migrate?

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
  - Trigger event [STH_relics_flavour.1002](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1002.md) after 14 days
- **If the following is true:**
  - **The source:**
    - Country flag *"risian_hedony"* is set
- **Then do:**
  - Trigger event [STH_relics_flavour.902](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.902.md) after 14 days
- **If the following is true:**
  - **The source:**
    - Country flag *"xahean_council"* is set
- **Then do:**
  - Trigger event [STH_relics_flavour.952](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.952.md) after 14 days
- **If the following is true:**
  - **The source:**
    - Country flag *"ferengi_alliance"* is set
- **Then do:**
  - Trigger event [theFederation.1500](https://www.stnewhorizons.org/ai/events/theFederation.1500.md) after 1 days
- **If the following is true:**
  - **The source:**
    - Country flag *"bajoran_republic"* is set
- **Then do:**
  - Trigger event [theFederation.1501](https://www.stnewhorizons.org/ai/events/theFederation.1501.md) after 1 days
- **If the following is true:**
  - **The source:**
    - Country flag *"trill_republic"* is set
- **Then do:**
  - Trigger event [theFederation.1502](https://www.stnewhorizons.org/ai/events/theFederation.1502.md) after 1 days

## Options (3)

1. Welcome to \[Root.Capital.GetName\].
2. Sponsor settlement on a colony world.
3. Their place is on \[From.Capital.GetName\].

## Option 1 of 3: Welcome to \[Root.Capital.GetName\].

Button text key: `theFederation.1010.a`

### Requires

The option can only be picked if:

- **The capital planet:**
  - Free housing: more than 0

### Effects

- ***Behind the scenes:***
  - **The capital planet:**
    - **Resettle Pop Group:**
      - $CURRENT$: Event Target:FedPop
      - planet: This
      - +0.01 PERCENTAGE

## Option 2 of 3: Sponsor settlement on a colony world.

Button text key: `theFederation.1010.b`

### Requires

The option can only be picked if:

- **For any owned planet where:**
  - Free housing: more than 0
  - **Not:** Is the same as The root scope -> The capital planet

### Effects

- ***Behind the scenes:***
  - **Pick a random owned planet:**
    - **Where:**
      - Free housing: more than 0
      - **Not:** Is the same as The root scope -> The capital planet
    - **Resettle Pop Group:**
      - $CURRENT$: Event Target:FedPop
      - planet: This
      - +0.01 PERCENTAGE

## Option 3 of 3: Their place is on \[From.Capital.GetName\].

Button text key: `theFederation.1010.c`

## Triggered By (2)

Events that fire this event:

- [Federation Membership](https://www.stnewhorizons.org/ai/events/STH_observation.600.md) (`STH_observation.600`) - via its own effects (not a specific option)
- [The revolution ends](https://www.stnewhorizons.org/ai/events/STH_synthetics.55.md) (`STH_synthetics.55`) - via option 4 "Offer a place in the Federation."

## Triggers (6)

Events this event fires:

- [Risian Gift](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.902.md) (`STH_relics_flavour.902`) - from the event's own effects (not a specific option)
- [Xahean Ingenuity](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.952.md) (`STH_relics_flavour.952`) - from the event's own effects (not a specific option)
- [Metaphasic Particles Collector](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1002.md) (`STH_relics_flavour.1002`) - from the event's own effects (not a specific option)
- [`theFederation.1500`](https://www.stnewhorizons.org/ai/events/theFederation.1500.md) - from the event's own effects (not a specific option)
- [`theFederation.1501`](https://www.stnewhorizons.org/ai/events/theFederation.1501.md) - from the event's own effects (not a specific option)
- [`theFederation.1502`](https://www.stnewhorizons.org/ai/events/theFederation.1502.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`)
- depth 1: [\[From.GetName\] Rejects the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.119.md) (`theFederation.119`)
- depth 2: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.1170.md) (`theFederation.1170`)
- depth 3: [\[From.GetName\] Joins the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.1171.md) (`theFederation.1171`)
- depth 4: [Federation Membership](https://www.stnewhorizons.org/ai/events/STH_observation.600.md) (`STH_observation.600`)
- depth 5: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1010.md) (`theFederation.1010`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
