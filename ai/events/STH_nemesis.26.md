# Reman population slaughtered

- **Type:** Event
- **ID:** `STH_nemesis.26`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.26](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.26)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** Reman population slaughtered (text key `STH_nemesis.26.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

Our tactical reports indicate that their has been a final showdown between the Romulan and Reman people. An uprising by an individual that our intelligence services can only identify as a Reman named Shinzon was put down by the Romulan fleet. In an unexpected measure of mercy it appears the remaining Reman lives were spared any further punishment. Although many commentators suspect working conditions within the mines will become a lot less pleasant, if that is even possible!

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - Country flag *"romulan_star_empire"* is set
  - Country flag *"the_borg_collective"* is set

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered By (1)

Events that fire this event:

- [Shinzon defeated](https://www.stnewhorizons.org/ai/events/STH_nemesis.24.md) (`STH_nemesis.24`) - via option 2 "There has been enough death for one day."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Shinzon defeated](https://www.stnewhorizons.org/ai/events/STH_nemesis.24.md) (`STH_nemesis.24`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Shinzon defeated](https://www.stnewhorizons.org/ai/events/STH_nemesis.24.md) (`STH_nemesis.24`)
- depth 1: [Reman population slaughtered](https://www.stnewhorizons.org/ai/events/STH_nemesis.25.md) (`STH_nemesis.25`)
- depth 1: [Reman population slaughtered](https://www.stnewhorizons.org/ai/events/STH_nemesis.26.md) (`STH_nemesis.26`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
