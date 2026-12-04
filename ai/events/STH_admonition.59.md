# Borg Artifact destroyed

- **Type:** Event
- **ID:** `STH_admonition.59`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.59](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.59)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Borg Artifact destroyed (text key `STH_admonition.58.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_borgExplosion` ([image](https://www.stnewhorizons.org/pictures/borg_explosion.webp))
- **Source file:** `STH_admonition_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

It appears there has been a Borg incursion within Romulan space, the normally secretive empire has confirmed that they were forced to destroy a large Borg Cube and whilst details of the event are limited, it seems unlikely that the battle was as straightforward as the Romulan propaganda division would have us believe.

## Description variant 2 of 3

\[Root.GetRulerTitle\] \[Root.GetRulerName\] we have managed to subdue to Borg Cube, but many of our military and scientific personnel who were on the cube when it reactivated were assimilated and subsequently lost in the battle. There are enough sizeable chunks of debris that should allow us to conduct further investigations, but as part of a galaxy wide project, to avoid any further financial impact to the Empire.

## Description variant 3 of 3

Species 3783, the Romulans, have managed to destroy one of our long range tactical vessels orbiting planet designated Terix. The vessel had suffered a catastrophic sub-matrix collapse and was no longer of any use to the collective. Had the vessel been fully operational we would have added their biological distinctiveness to our own. Their victory is irrelevant.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **Target "borgCollective":**
  - Apply opinion modifier *"opinion_concerned"* towards Target "romulan star empire"

## Triggered By (1)

Events that fire this event:

- [Borg Artifact destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.58.md) (`STH_admonition.58`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Borg Artifact destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.58.md) (`STH_admonition.58`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Borg Artifact destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.58.md) (`STH_admonition.58`)
- depth 1: [Borg Artifact destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.59.md) (`STH_admonition.59`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
