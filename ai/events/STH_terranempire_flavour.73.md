# The Interregnum

- **Type:** Event
- **ID:** `STH_terranempire_flavour.73`
- **Listed in:** [Events > STH_terranempire_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-terranempire-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.73](https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.73)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terranempire_flavour` (faction: mirror, category: misc, 30 events)
- **Title:** The Interregnum (text key `STH_terranempire_flavour.73.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `STH_emperorAssassination4` ([image](https://www.stnewhorizons.org/pictures/emperorAssassination4.webp))
- **Source file:** `STH_terranempire_flavour_events.txt`

## Description

Tearing down the old statues and monuments of the previous rulers of the \[Root.GetName\] and replacing them with grander, more powerful icons has been a large infrastructure project for the \[Root.GetName\], and looking upon the vast incomplete buildings, delays in construction and defaced monuments in the cities of the empire leaves \[terranEmperor.GetTitle\] \[terranEmperor.GetName\] with a vast sense of despair.

Everywhere any of the subjects of the \[Root.GetName\] go, they know that \[terranEmperor.GetTitle\] \[terranEmperor.GetName\] is weak and incapable of leadership. Rumours of rebellion appear to be formenting throughout the \[Root.GetName\]...

## Trigger Conditions

The event can only fire if:

- Country flag *"terran_empire"* is set
- ruler exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Ruler:**
  - Remember this as target *"terranEmperor"*

## Options (1)

1. This is a disaster.

## Option 1 of 1: This is a disaster.

Button text key: `STH_terranempire_flavour.73.a`

### Effects

- ***Behind the scenes:***
  - **Pick a random owned planet:**
    - **Where:**
      - **The controller:**
        - Is the same as The root scope
      - **Any Owned Pop Group:**
        - Is enslaved
      - **Pop Amount Percentage:**
        - Percentage: more than 0.1
        - **Where:**
          - Happiness: fewer than 0.3
    - **The planet:**
      - **Carrier Event:**
        - Id: STH Terranempire Flavour.100
        - `days = 10`
        - +30

## Triggered By (1)

Events that fire this event:

- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.50.md) (`STH_terranempire_flavour.50`) - via option 6 "Great monuments should be built to my greatness."

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [`STH_terranempire_flavour.45`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.45.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_terranempire_flavour.45`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.45.md)
- depth 1: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.50.md) (`STH_terranempire_flavour.50`)
- depth 2: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.73.md) (`STH_terranempire_flavour.73`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
