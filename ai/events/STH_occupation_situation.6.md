# Declare War on the Bajoran Republic

- **Type:** Event
- **ID:** `STH_occupation_situation.6`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.6](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Declare War on the Bajoran Republic (text key `STH_occupation_situation.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajor_occupation` ([image](https://www.stnewhorizons.org/pictures/bajor_occupation.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

The audacity of the Bajoran government! They have reject our gracious offer. For their own good we have no choice but to provide our protection we must take what is ours by force.

## Options (1)

1. What if we say no?

## Option 1 of 1: What if we say no?

Button text key: `STH_occupation_situation.5.a`

### Effects

- **Declare War:**
  - **Target:** event_target:bajoran_republic
  - Attacker War Goal: Bajoran Occupation
- **For every country:**
  - **Where:**
    - Has communications with Target "cardassian union"
    - **Not:** Is the same as Target "cardassian union"
  - Trigger event [STH_occupation_situation.8](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.8.md) after 1 days

### Triggers events

- [Cardassia claims Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.8.md) (`STH_occupation_situation.8`)

## Triggers (1)

Events this event fires:

- [Cardassia claims Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.8.md) (`STH_occupation_situation.8`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Declare War on the Bajoran Republic](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.6.md) (`STH_occupation_situation.6`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Declare War on the Bajoran Republic](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.6.md) (`STH_occupation_situation.6`) <- **this event**
- depth 1: [Cardassia claims Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.8.md) (`STH_occupation_situation.8`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
