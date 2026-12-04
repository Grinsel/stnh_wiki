# Historic Agreement between Federation and Klingons

- **Type:** Event
- **ID:** `STH_federation_story.1050`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1050](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1050)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Historic Agreement between Federation and Klingons (text key `STH_federation_story.1050.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federation_klingon` ([image](https://www.stnewhorizons.org/pictures/federation_klingon.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The Federation and Klingon Empire appear to have signed a historic treaty bringing each empire closer together and ending a century of on and off violence between the two major powers.

We shall see what this means for the rest of the Alpha and Beta Quadrants.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"united_federation_of_planets"* is set
  - Country flag *"klingon_empire"* is set
  - Country flag *"undine_vanguard"* is set
  - Country flag *"the_borg_collective"* is set

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered By (1)

Events that fire this event:

- [Khitomer Accords Signed](https://www.stnewhorizons.org/ai/events/STH_federation_story.1049.md) (`STH_federation_story.1049`) - via option 1 "To the Undiscovered Country."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_federation_story.1058`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1058.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_federation_story.1058`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1058.md)
- depth 1: [General Chang defeated](https://www.stnewhorizons.org/ai/events/STH_federation_story.1046.md) (`STH_federation_story.1046`)
- depth 1: [Will there be peace](https://www.stnewhorizons.org/ai/events/STH_federation_story.1047.md) (`STH_federation_story.1047`)
- depth 2: [Klingon's Reject the Accords](https://www.stnewhorizons.org/ai/events/STH_federation_story.1048.md) (`STH_federation_story.1048`)
- depth 2: [Khitomer Accords Signed](https://www.stnewhorizons.org/ai/events/STH_federation_story.1049.md) (`STH_federation_story.1049`)
- depth 3: [Historic Agreement between Federation and Klingons](https://www.stnewhorizons.org/ai/events/STH_federation_story.1050.md) (`STH_federation_story.1050`) <- **this event**
- depth 2: [`STH_federation_story.1059`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1059.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
