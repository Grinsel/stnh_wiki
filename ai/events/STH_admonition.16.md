# Scientist found dead

- **Type:** Event
- **ID:** `STH_admonition.16`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.16](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.16)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Scientist found dead (text key `STH_admonition.16.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_leaderDeath` ([image](https://www.stnewhorizons.org/pictures/leaderDeath.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

\[zhat_vash_sci_target_leader2_country.GetRulerTitle\] \[zhat_vash_sci_target_leader2_country.GetRulerName\], it appears that \[zhat_vash_sci_target_leader2.GetName\] has taken their own life unexpectedly, our security division found them alone in their quarters. They were one of our leading experts in the subject of synthetic life and a promising member of our science team.

## Options (1)

1. Shocking news.

## Option 1 of 1: Shocking news.

Button text key: `STH_admonition.16.a`

### Effects

- Medium Fixed Influence Cost: **yes**

## Triggered By (2)

Events that fire this event:

- [Scientist no longer interested in synthetic research](https://www.stnewhorizons.org/ai/events/STH_admonition.15.md) (`STH_admonition.15`) - via option 1 "Bad News."
- [Zhat Vash - Mission Failure](https://www.stnewhorizons.org/ai/events/STH_admonition.17.md) (`STH_admonition.17`) - via option 2 "Dispose of the Scientist."

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md)
- depth 1: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.2.md) (`STH_admonition.2`)
- depth 2: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.3.md) (`STH_admonition.3`)
- depth 3: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.4.md) (`STH_admonition.4`)
- depth 4: [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.20.md) (`STH_admonition.20`)
- depth 5: [`STH_admonition.10`](https://www.stnewhorizons.org/ai/events/STH_admonition.10.md)
- depth 6: [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.11.md) (`STH_admonition.11`)
- depth 7: [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.13.md) (`STH_admonition.13`)
- depth 8: [Zhat Vash - Mission Failure](https://www.stnewhorizons.org/ai/events/STH_admonition.17.md) (`STH_admonition.17`)
- depth 9: [Scientist found dead](https://www.stnewhorizons.org/ai/events/STH_admonition.16.md) (`STH_admonition.16`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
