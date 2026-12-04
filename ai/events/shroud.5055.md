# Proxy Warmongering Revealed

- **Type:** Event
- **ID:** `shroud.5055`
- **Listed in:** [Events > shroud](https://www.stnewhorizons.org/ai/events/groups/shroud.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=shroud&selectedEvent=shroud.5055](https://www.stnewhorizons.org/events.html?namespace=shroud&selectedEvent=shroud.5055)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `shroud` (faction: generic, category: misc, 13 events)
- **Title:** Proxy Warmongering Revealed (text key `shroud.5055.title`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_intelligence_report` ([image](https://www.stnewhorizons.org/pictures/intelligence_report.webp))
- **Source file:** `shroud_events.txt`

## Description

No text of its own (the text is chosen inside the condition below).

**Condition** (this text is used if):

- **If the following is true:**
  - Is a Galactic Community member
- **Then do:**
  - We were fooled. Our intelligence operatives intercepted covert communications from the \[from.GetName\]. These revealed their plot to plunge us into a proxy war. They have vehemently denied any involvement, but the damage to our relationship is already done. News of their duplicity has spread rapidly, adversely affecting the reputation of the \[from.GetName\] throughout the galaxy.
- **Otherwise:**
  - We were fooled. Our intelligence operatives intercepted covert communications from the \[from.GetName\]. These revealed their plot to plunge us into a proxy war. They have vehemently denied any involvement, but the damage to our relationship is already done.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Apply opinion modifier *"opinion_proxy_war_busted"* towards The source

## Options (1)

1. Terrible news...

## Option 1 of 1: Terrible news...

Button text key: `TERRIBLE`

## Triggered By (1)

Events that fire this event:

- [`shroud.5054`](https://www.stnewhorizons.org/ai/events/shroud.5054.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`shroud.5051`](https://www.stnewhorizons.org/ai/events/shroud.5051.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`shroud.5051`](https://www.stnewhorizons.org/ai/events/shroud.5051.md)
- depth 1: [`shroud.5054`](https://www.stnewhorizons.org/ai/events/shroud.5054.md)
- depth 1: [`shroud.5059`](https://www.stnewhorizons.org/ai/events/shroud.5059.md)
- depth 2: [Proxy Warmongering Revealed](https://www.stnewhorizons.org/ai/events/shroud.5055.md) (`shroud.5055`) <- **this event**
- depth 2: [Proxy Warmongering Revealed](https://www.stnewhorizons.org/ai/events/shroud.5060.md) (`shroud.5060`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
