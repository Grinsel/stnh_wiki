# Bajor Backs out of Federation Membership

- **Type:** Event
- **ID:** `STH_federation_flavour.3`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.3](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Bajor Backs out of Federation Membership (text key `STH_federation_flavour.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_flavour_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

\[Root.GetLeaderName\], after much deliberation with the Vedek Council, the Kai, and the Ministers we have decided that membership is not in our best interests, while our religious beliefs may not be of much importance to you, we have given up so much of our heritage that this is a step too far. Maybe we can look at this union again, at a later date.

**Condition** (this text is used if):

- **Target "accessionStateLeader":**
  - **Not:** Leader flag *"kaiwinn"* is set

## Description variant 2 of 2

Oh my child, I am sure you meant no disrespect when you turned down our request, but I am sure 'even' you can understand how we Bajorans can no longer continue this game of membership with an organisation that holds us in such contempt... perhaps a more enlighted culture would welcome us and deserve the love the Prophets, and their Kai have to offer.

**Condition** (this text is used if):

- **Target "accessionStateLeader":**
  - Leader flag *"kaiwinn"* is set

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoran_republic"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Leader Class: Official
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `factor = 1000`
        - Leader flag *"kaiwinn"* is set
      - **Modifier:**
        - `factor = 10`
        - Leader flag *"bajoranKai"* is set
      - **Modifier:**
        - `factor = 5`
        - Leader flag *"bajoranVedek"* is set
    - Remember this as target *"accessionStateLeader"*

## Options (1)

1. It is a shame it has ended this way.

## Option 1 of 1: It is a shame it has ended this way.

Button text key: `STH_federation_flavour.3.a`

### Effects

- **Target "accessionState":**
  - Set country flag *"federation_membership_abort_cooldown"* (10 years)
- **Random Situation:**
  - **Where:**
    - Is Situation Type: \[Target.GetAdjective\] Integration into the \[Owner.GetAdjective\]
  - Abort Situation: This

### Flags set

`federation_membership_abort_cooldown`

## Triggered By (1)

Events that fire this event:

- [Incoming Transmission From Kai \[bajoranKai.GetName\]](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.2.md) (`STH_federation_flavour.2`) - via option 3 "The dress code is non-negotiable."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [\[bajoran_republic.GetName\] Accession Process](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.1.md) (`STH_federation_flavour.1`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [\[bajoran_republic.GetName\] Accession Process](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.1.md) (`STH_federation_flavour.1`)
- depth 1: [Incoming Transmission From Kai \[bajoranKai.GetName\]](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.2.md) (`STH_federation_flavour.2`)
- depth 2: [Bajor Backs out of Federation Membership](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.3.md) (`STH_federation_flavour.3`) <- **this event**

## Flags set by this event

`federation_membership_abort_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
