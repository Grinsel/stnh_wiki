# Escalation Avoided

- **Type:** Event
- **ID:** `STH_prodigy.115`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.115](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.115)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** Escalation Avoided (text key `STH_prodigy.115.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_prodigy_crew` ([image](https://www.stnewhorizons.org/pictures/prodigy_crew.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description

Using all their skills the Starfleet officer manages to reach the Vau N'Akat Order, using an impassioned speech, the Vau N'Akat Order agree that now is not the time for further escalation of the ongoing conflict and agree that for now, they will leave the Diviner to his plans.

## Options (1)

1. Great News.

## Option 1 of 1: Great News.

Button text key: `STH_prodigy.115.a`

### Effects

- Set country flag *"prodigy_situation_no_reinforcements"*
- Trigger event [STH_prodigy.117](https://www.stnewhorizons.org/ai/events/STH_prodigy.117.md)

### Triggers events

- [Supernova Part II](https://www.stnewhorizons.org/ai/events/STH_prodigy.117.md) (`STH_prodigy.117`)

### Flags set

`prodigy_situation_no_reinforcements`

## Triggered By (1)

Events that fire this event:

- [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.114.md) (`STH_prodigy.114`) - via option 1 "Attempt to de-escalate the situation."

## Triggers (1)

Events this event fires:

- [Supernova Part II](https://www.stnewhorizons.org/ai/events/STH_prodigy.117.md) (`STH_prodigy.117`) - from option 1

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.101.md) (`STH_prodigy.101`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.101.md) (`STH_prodigy.101`)
- depth 1: [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.114.md) (`STH_prodigy.114`)
- depth 2: [Escalation Avoided](https://www.stnewhorizons.org/ai/events/STH_prodigy.115.md) (`STH_prodigy.115`) <- **this event**

## Flags set by this event

`prodigy_situation_no_reinforcements`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
