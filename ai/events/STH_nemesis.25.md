# Reman population slaughtered

- **Type:** Event
- **ID:** `STH_nemesis.25`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.25](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.25)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** Reman population slaughtered (text key `STH_nemesis.25.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_burning_settlement` ([image](https://www.stnewhorizons.org/pictures/burning_settlement.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

Our tactical reports indicate that their has been a final showdown between the Romulan and Reman people. An uprising by an individual that our intelligence services can only identify as a Reman named Shinzon was put down by the Romulan fleet. What followed appears to have been a massacre, with Romulan forces wiping out the remaining Reman's dwelling on their homeworld.

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - Country flag *"romulan_star_empire"* is set
  - Country flag *"the_borg_collective"* is set

## Options (2)

1. Understood.
2. This is horrific.

## Option 1 of 2: Understood.

Button text key: `sth_understood`

## Option 2 of 2: This is horrific.

Button text key: `STH_nemesis.25.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic

### Effects

- Apply opinion modifier *"opinion_concerned"* towards Target "romulan star empire"

## Triggered By (1)

Events that fire this event:

- [Shinzon defeated](https://www.stnewhorizons.org/ai/events/STH_nemesis.24.md) (`STH_nemesis.24`) - via option 1 "Wipe out the remaining Remans on Remus."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Shinzon defeated](https://www.stnewhorizons.org/ai/events/STH_nemesis.24.md) (`STH_nemesis.24`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Shinzon defeated](https://www.stnewhorizons.org/ai/events/STH_nemesis.24.md) (`STH_nemesis.24`)
- depth 1: [Reman population slaughtered](https://www.stnewhorizons.org/ai/events/STH_nemesis.25.md) (`STH_nemesis.25`) <- **this event**
- depth 1: [Reman population slaughtered](https://www.stnewhorizons.org/ai/events/STH_nemesis.26.md) (`STH_nemesis.26`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
