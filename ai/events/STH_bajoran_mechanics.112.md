# Vedek Assembly

- **Type:** Event
- **ID:** `STH_bajoran_mechanics.112`
- **Listed in:** [Events > STH_bajoran_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.112](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.112)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_mechanics` (faction: bajoran, category: misc, 36 events)
- **Title:** Vedek Assembly (text key `STH_bajoran_mechanics.112.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_vedekAssembly` ([image](https://www.stnewhorizons.org/pictures/vedekAssembly.webp))
- **Source file:** `STH_bajoran_mechanics_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The private appointment between \[Root.GetRulerTitle\] \[Root.GetRulerName\] and Kai \[FromFrom.GetName\] had been scheduled for the morning of the fifth day of the Commune. In the Kai's antechamber however, the \[Root.GetRulerTitle\] grew impatient with a number of perceived delays and spoke harshly with the attending Ranjens.

On hearing of the altercation, the Kai postponed the meeting indefinitely.

**Condition** (this text is used if):

- **The source's source:**
  - Leader flag *"bajoranKai"* is set

## Description variant 2 of 2

The private appointment between \[Root.GetRulerTitle\] \[Root.GetRulerName\] and Vedek \[FromFrom.GetName\] had been scheduled for the morning of the third day of the Commune. In the Vedek's antechamber however, the \[Root.GetRulerTitle\] grew impatient with a number of perceived delays and spoke harshly with the attending Ranjen.

On hearing of the altercation, the Vedek postponed the meeting indefinitely.

**Condition** (this text is used if):

- **The source's source:**
  - Leader flag *"bajoranVedek"* is set

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_bajoran_mechanics.112.a`

## Triggered By (1)

Events that fire this event:

- [`STH_bajoran_mechanics.110`](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.110.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.102.md) (`STH_bajoran_mechanics.102`); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.102.md) (`STH_bajoran_mechanics.102`)
- depth 1: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.100.md) (`STH_bajoran_mechanics.100`)
- depth 2: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.101.md) (`STH_bajoran_mechanics.101`)
- depth 2: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.103.md) (`STH_bajoran_mechanics.103`)
- depth 3: [`STH_bajoran_mechanics.110`](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.110.md)
- depth 4: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.111.md) (`STH_bajoran_mechanics.111`)
- depth 4: [Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.112.md) (`STH_bajoran_mechanics.112`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
