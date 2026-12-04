# Klingon's Reject the Accords

- **Type:** Event
- **ID:** `STH_federation_story.1048`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1048](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1048)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Klingon's Reject the Accords (text key `STH_federation_story.1048.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_KhitomerConference` ([image](https://www.stnewhorizons.org/pictures/KhitomerConference.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Our diplomats have withdrawn from Khitomer, the acts over the last few weeks have all but destroyed any chance that the Klingons would sign the peace treaty and as feared they have pulled out of the talks and ordered all Federation envoys from their space. Our attempts to tame the Undiscovered Country has failed, the relationship between \[Root.Capital_scope.GetName\] and Qo'nos are perhaps worse than ever.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Event chain *"undiscovered_country_event_chain"* is active
- **Then do:**
  - End event chain: *"undiscovered_country_event_chain"*

## Options (1)

1. Such a shame.

## Option 1 of 1: Such a shame.

Button text key: `STH_federation_story.1048.a`

## Triggered By (1)

Events that fire this event:

- [Will there be peace](https://www.stnewhorizons.org/ai/events/STH_federation_story.1047.md) (`STH_federation_story.1047`) - via option 2 "Reject the Accords."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_federation_story.1058`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1058.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_federation_story.1058`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1058.md)
- depth 1: [General Chang defeated](https://www.stnewhorizons.org/ai/events/STH_federation_story.1046.md) (`STH_federation_story.1046`)
- depth 1: [Will there be peace](https://www.stnewhorizons.org/ai/events/STH_federation_story.1047.md) (`STH_federation_story.1047`)
- depth 2: [Klingon's Reject the Accords](https://www.stnewhorizons.org/ai/events/STH_federation_story.1048.md) (`STH_federation_story.1048`) <- **this event**
- depth 2: [Khitomer Accords Signed](https://www.stnewhorizons.org/ai/events/STH_federation_story.1049.md) (`STH_federation_story.1049`)
- depth 3: [Historic Agreement between Federation and Klingons](https://www.stnewhorizons.org/ai/events/STH_federation_story.1050.md) (`STH_federation_story.1050`)
- depth 2: [`STH_federation_story.1059`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1059.md)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `undiscovered_country_event_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_klingonTMPEra`
- **Source file:** `STH_federation_event_chains.txt`
- **Other events referring to it (7):** [A new beginning for the Empire](https://www.stnewhorizons.org/ai/events/STH_federation_story.1001.md) (`STH_federation_story.1001`), [A Brave New World](https://www.stnewhorizons.org/ai/events/STH_federation_story.1004.md) (`STH_federation_story.1004`), [Assassination attempt prevented](https://www.stnewhorizons.org/ai/events/STH_federation_story.1025.md) (`STH_federation_story.1025`), [Klingons Attacked](https://www.stnewhorizons.org/ai/events/STH_federation_story.1026.md) (`STH_federation_story.1026`), [Will there be peace](https://www.stnewhorizons.org/ai/events/STH_federation_story.1047.md) (`STH_federation_story.1047`), [Khitomer Accords Signed](https://www.stnewhorizons.org/ai/events/STH_federation_story.1049.md) (`STH_federation_story.1049`), [Federation refuse to help](https://www.stnewhorizons.org/ai/events/STH_federation_story.1051.md) (`STH_federation_story.1051`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
