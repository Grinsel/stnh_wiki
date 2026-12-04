# Borg Artifact destroyed

- **Type:** Event
- **ID:** `STH_admonition.55`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.55](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.55)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Borg Artifact destroyed (text key `STH_admonition.55.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_borgExplosion` ([image](https://www.stnewhorizons.org/pictures/borg_explosion.webp))
- **Source file:** `STH_admonition_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

It appears there has been a Borg incursion within Romulan space, the normally secretive empire has confirmed that they were forced to destroy a large Borg Cube and whilst details of the event are limited, it seems that the vessel was heavily damaged and the Romulans deemed it to be of no strategic importance.

## Description variant 2 of 3

\[Root.GetRulerTitle\] \[Root.GetRulerName\] we have managed to blow up the Borg Cube as ordered, many of our scientists are unhappy at the decision, but the Tal Shiar are already moving in to suppress any of their 'concerns' as always the safety and prosperity of the Romulan Star Empire comes first.

## Description variant 3 of 3

Species 3783, the Romulans, have managed to destroy one of our long range tactical vessels orbiting planet designated Terix. The vessel had suffered a catastrophic sub-matrix collapse and was defenceless. Had the vessel been fully operational we would have added their biological distinctiveness to our own. We have elevated the threat level of Species 3783.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"borg_artifact_destroyed"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered By (1)

Events that fire this event:

- [We now control the Borg Artifact](https://www.stnewhorizons.org/ai/events/STH_admonition.52.md) (`STH_admonition.52`) - via option 3 "We must destroy it now."

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`)
- depth 1: [Borg Cube found heavily damaged](https://www.stnewhorizons.org/ai/events/STH_admonition.51.md) (`STH_admonition.51`)
- depth 2: [We now control the Borg Artifact](https://www.stnewhorizons.org/ai/events/STH_admonition.52.md) (`STH_admonition.52`)
- depth 3: [Borg Artifact destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.55.md) (`STH_admonition.55`) <- **this event**

## Flags set by this event

`borg_artifact_destroyed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
