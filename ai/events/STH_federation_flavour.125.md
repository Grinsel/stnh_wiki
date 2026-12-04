# Formal Objection from \[STH_federation_flavour_120_country.GetName\]

- **Type:** Event
- **ID:** `STH_federation_flavour.125`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.125](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.125)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Formal Objection from \[STH_federation_flavour_120_country.GetName\] (text key `STH_federation_flavour.125.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_flavour_events.txt`

## Description

President! We wish to strongly object to your agreement to allow these misogynist views within the Federation, our union stands for equality for all and your decision makes a mockery of all that we stand for the females in our culture have not fought for their rights for centuries to stand alongside an empire that treats them in such a way.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"STH_federation_flavour_120"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - Remember this as target *"accessionStateLeader"*
  - Remember this as target *"STH_federation_flavour_120_country"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **Target "STH federation flavour 120 country":**
  - Apply opinion modifier *"opinion_insult"* towards Target "united federation of planets"

## Triggered By (2)

Events that fire this event:

- [Gender Policy Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.120.md) (`STH_federation_flavour.120`) - via option 2 "Make an exception."
- [Gender Policy Rejected](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.123.md) (`STH_federation_flavour.123`) - via option 1 "Understood."

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Gender Policy Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.120.md) (`STH_federation_flavour.120`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Gender Policy Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.120.md) (`STH_federation_flavour.120`)
- depth 1: [Gender Policy Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.121.md) (`STH_federation_flavour.121`)
- depth 1: [Formal Objection from \[STH_federation_flavour_120_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.124.md) (`STH_federation_flavour.124`)
- depth 1: [Formal Objection from \[STH_federation_flavour_120_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.125.md) (`STH_federation_flavour.125`) <- **this event**
- depth 2: [Gender Policy Reformed](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.122.md) (`STH_federation_flavour.122`)
- depth 2: [Gender Policy Rejected](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.123.md) (`STH_federation_flavour.123`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
