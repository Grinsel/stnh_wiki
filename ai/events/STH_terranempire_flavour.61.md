# The Interregnum

- **Type:** Event
- **ID:** `STH_terranempire_flavour.61`
- **Listed in:** [Events > STH_terranempire_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-terranempire-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.61](https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.61)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terranempire_flavour` (faction: mirror, category: misc, 30 events)
- **Title:** The Interregnum (text key `STH_terranempire_flavour.61.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_terranSpeech` ([image](https://www.stnewhorizons.org/pictures/terranSpeech.webp))
- **Source file:** `STH_terranempire_flavour_events.txt`

## Description

Placating those who seek to rule the \[Root.GetName\] was more difficult than expected, with bribes, gifts and other material goods not going as far as initially hoped.

We can offer more bribes in order to secure the loyalty of our enemies for now, or risk another coup.

## Trigger Conditions

The event can only fire if:

- Country flag *"terran_empire"* is set
- ruler exists

## Options (2)

1. No, they have had enough.
2. Offer more 'gifts'.

## Option 1 of 2: No, they have had enough.

Button text key: `STH_terranempire_flavour.61.a`

### Effects

- Trigger event [STH_terranempire_flavour.62](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.62.md) after 1 days

### Triggers events

- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.62.md) (`STH_terranempire_flavour.62`)

## Option 2 of 2: Offer more 'gifts'.

Button text key: `STH_terranempire_flavour.61.b`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Latinum
  - Value: more than 499

### Effects

- Large Fixed Latinum Cost: **yes**

## Triggered By (1)

Events that fire this event:

- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.50.md) (`STH_terranempire_flavour.50`) - via option 1 "Bribe opponents with gifts."

## Triggers (1)

Events this event fires:

- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.62.md) (`STH_terranempire_flavour.62`) - from option 1

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [`STH_terranempire_flavour.45`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.45.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_terranempire_flavour.45`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.45.md)
- depth 1: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.50.md) (`STH_terranempire_flavour.50`)
- depth 2: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.61.md) (`STH_terranempire_flavour.61`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
