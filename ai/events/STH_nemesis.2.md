# Reman equal status rejected

- **Type:** Event
- **ID:** `STH_nemesis.2`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.2](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** Reman equal status rejected (text key `STH_nemesis.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_reman2` ([image](https://www.stnewhorizons.org/pictures/reman2.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

\[Root.GetRulerTitle\], news is escaping the Romulan Star Empire, it appears the long oppressed Reman people made a bold move to speak out against their living conditions and requested more freedom from their Romulan overlords.

However as expected these freedoms were quickly rejected. The Romulan people rarely afford equality on those they consider beneath them.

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

- [Reman Discontent](https://www.stnewhorizons.org/ai/events/STH_nemesis.1.md) (`STH_nemesis.1`) - via option 1 "Denied! Return them to the dark!"

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [The Reman Question](https://www.stnewhorizons.org/ai/events/STH_nemesis.20.md) (`STH_nemesis.20`)
- depth 5: [The Reman Problem](https://www.stnewhorizons.org/ai/events/STH_nemesis.30.md) (`STH_nemesis.30`)
- depth 6: [Reman equal status granted](https://www.stnewhorizons.org/ai/events/STH_nemesis.3.md) (`STH_nemesis.3`)
- depth 7: [Reman Discontent](https://www.stnewhorizons.org/ai/events/STH_nemesis.1.md) (`STH_nemesis.1`)
- depth 8: [Reman equal status rejected](https://www.stnewhorizons.org/ai/events/STH_nemesis.2.md) (`STH_nemesis.2`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
