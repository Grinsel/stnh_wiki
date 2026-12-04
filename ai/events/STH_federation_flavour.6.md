# The Klingons back out of Federation Membership

- **Type:** Event
- **ID:** `STH_federation_flavour.6`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.6](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** The Klingons back out of Federation Membership (text key `STH_federation_flavour.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_flavour_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\] I come from a proud race, a fierce race, and your refusal to allow us a small token of our culture is seen as too big an insult for many of our warriors to stand. The Klingon way is proud and spirited and your position demonstrated there is too big a gap between us for the Empire to join your alliance of Planets. Maybe we can resume the talk at a later date, but not today. Qapla'.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - **Not:** Leader Class: Envoy
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `factor = 1000`
        - Is Hero: **yes**
      - **Modifier:**
        - `factor = 10`
        - Leader flag *"bajoranKai"* is set
      - **Modifier:**
        - `factor = 5`
        - Leader flag *"bajoranVedek"* is set
    - Remember this as target *"accessionStateLeader"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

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

- [Meeting with the Chancellor](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.5.md) (`STH_federation_flavour.5`) - via option 3 "The dress code is non-negotiable."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Klingon House Markings](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.4.md) (`STH_federation_flavour.4`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Klingon House Markings](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.4.md) (`STH_federation_flavour.4`)
- depth 1: [Meeting with the Chancellor](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.5.md) (`STH_federation_flavour.5`)
- depth 2: [The Klingons back out of Federation Membership](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.6.md) (`STH_federation_flavour.6`) <- **this event**

## Flags set by this event

`federation_membership_abort_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
