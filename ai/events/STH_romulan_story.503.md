# Corillian Remnant

- **Type:** Event
- **ID:** `STH_romulan_story.503`
- **Listed in:** [Events > STH_romulan_story](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_story&selectedEvent=STH_romulan_story.503](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_story&selectedEvent=STH_romulan_story.503)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_romulan_story` (faction: romulan, category: story, 33 events)
- **Title:** Corillian Remnant (text key `STH_romulan_story.503.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_MirrorUniverse1` ([image](https://www.stnewhorizons.org/pictures/mirrorCrisis1.webp))
- **Source file:** `STH_romulan_story_events.txt`

## Description

The Corillian Remnant has been destroyed, and with it the last vestiges of the Stellar Kingdom of Corill.

Now, all races will know that to attack the \[Root.GetName\] is to invite utter annihilation.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_romulan_story.503.a`

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Influence
  - `value = 12`
  - `min = 50`

## Triggered By (1)

Events that fire this event:

- [`STH_romulan_story.502`](https://www.stnewhorizons.org/ai/events/STH_romulan_story.502.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_romulan_story.502`](https://www.stnewhorizons.org/ai/events/STH_romulan_story.502.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_romulan_story.502`](https://www.stnewhorizons.org/ai/events/STH_romulan_story.502.md)
- depth 1: [Corillian Remnant](https://www.stnewhorizons.org/ai/events/STH_romulan_story.503.md) (`STH_romulan_story.503`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
