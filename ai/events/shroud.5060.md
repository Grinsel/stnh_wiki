# Proxy Warmongering Revealed

- **Type:** Event
- **ID:** `shroud.5060`
- **Listed in:** [Events > shroud](https://www.stnewhorizons.org/ai/events/groups/shroud.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=shroud&selectedEvent=shroud.5060](https://www.stnewhorizons.org/events.html?namespace=shroud&selectedEvent=shroud.5060)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `shroud` (faction: generic, category: misc, 13 events)
- **Title:** Proxy Warmongering Revealed (text key `shroud.5060.title`)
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
  - Though we managed to incite a conflict, the operation did not go entirely to plan. One of our agents' communications was intercepted, revealing our covert actions to all parties involved. Our attempts to explain away the affair were ineffective. Not only has this event harmed our relationships with the belligerents, but the scandal has damaged our reputation on a galactic scale.
- **Otherwise:**
  - Though we managed to incite a conflict, the operation did not go entirely to plan. One of our agents' communications was intercepted, revealing our covert actions to all parties involved. Our attempts to explain away the affair were ineffective. This event has significantly harmed our relationships with the belligerents.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Is a Galactic Community member
- **Then do:**
  - **If the following is true:**
    - Has active modifier **Proxy Warmongering Revealed**
  - **Then do:**
    - Remove modifier **"Proxy Warmongering Revealed"**
  - Apply modifier **"Proxy Warmongering Revealed"** for 10 years

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

**Tooltip:** *Empires involved in the Proxy War have their opinion of us changed by: -200* (key `shroud.5060.a.tt`)

### Effects

- **If the following is true:**
  - Is a Galactic Community member
- **Then do:**
  - **Tooltip info:**
    - Apply modifier **"Proxy Warmongering Revealed"** for 10 years

## Triggered By (1)

Events that fire this event:

- [`shroud.5059`](https://www.stnewhorizons.org/ai/events/shroud.5059.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`shroud.5051`](https://www.stnewhorizons.org/ai/events/shroud.5051.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`shroud.5051`](https://www.stnewhorizons.org/ai/events/shroud.5051.md)
- depth 1: [`shroud.5054`](https://www.stnewhorizons.org/ai/events/shroud.5054.md)
- depth 1: [`shroud.5059`](https://www.stnewhorizons.org/ai/events/shroud.5059.md)
- depth 2: [Proxy Warmongering Revealed](https://www.stnewhorizons.org/ai/events/shroud.5055.md) (`shroud.5055`)
- depth 2: [Proxy Warmongering Revealed](https://www.stnewhorizons.org/ai/events/shroud.5060.md) (`shroud.5060`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
