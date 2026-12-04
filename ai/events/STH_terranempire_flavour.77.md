# The Interregnum

- **Type:** Event
- **ID:** `STH_terranempire_flavour.77`
- **Listed in:** [Events > STH_terranempire_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-terranempire-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.77](https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.77)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terranempire_flavour` (faction: mirror, category: misc, 30 events)
- **Title:** The Interregnum (text key `STH_terranempire_flavour.77.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `STH_emperorAssassination4` ([image](https://www.stnewhorizons.org/pictures/emperorAssassination4.webp))
- **Source file:** `STH_terranempire_flavour_events.txt`

## Description

Whilst many of the subjects of the \[Root.GetName\] will never rise to any level of importance, the aristocracy within the empire can sometimes reign out of control.

With a lack of political know-how and backroom dealings, \[terranEmperor.GetTitle\] \[terranEmperor.GetName\] has managed to prove themselves weak and ineffectual in front of the political elite, who are now using blackmail, kidnapping and plain threats to plot and scheme their own way, paving the way for the lower classes to rebel!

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

Button text key: `STH_terranempire_flavour.77.a`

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

- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.50.md) (`STH_terranempire_flavour.50`) - via option 8 "Political Backstabbing."

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [`STH_terranempire_flavour.45`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.45.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_terranempire_flavour.45`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.45.md)
- depth 1: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.50.md) (`STH_terranempire_flavour.50`)
- depth 2: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.77.md) (`STH_terranempire_flavour.77`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
