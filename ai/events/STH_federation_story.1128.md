# Soul of Alar

- **Type:** Event
- **ID:** `STH_federation_story.1128`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1128](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1128)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Soul of Alar (text key `STH_federation_story.1128.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_skorrJihad5` ([image](https://www.stnewhorizons.org/pictures/skorrJihad5.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Faith in \[skorr_jihad_leader.GetName\]'s ability appears misplaced, as while team successfully cross half the the glacier in two days, the second half of the journey proves more difficult.

Pressing ahead on the third day, a great thundering crack is heard as the ground shakes for several seconds. An earthquake has exposed several new faults in the ice and \[skorr_jihad_leader.GetName\] slips into the gap, crashing into a ledge three metres down.

The team struggle to save \[skorr_jihad_leader.GetHerHim\] but eventually are able to pull \[skorr_jihad_leader.GetHerHim\] up to the ice above.

The rest of the journey is slow, but after another three days the glacier is cleared and the team rejoin TChar at the base of the tower.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set variable *"skorr_jihad_leader_health"* = -40

## Options (1)

1. The Soul must be inside.

## Option 1 of 1: The Soul must be inside.

Button text key: `STH_federation_story.1128.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_federation_story.1130](https://www.stnewhorizons.org/ai/events/STH_federation_story.1130.md) after 28 days (random delay up to 7 days)

### Triggers events

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1130.md) (`STH_federation_story.1130`)

## Triggered By (1)

Events that fire this event:

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1122.md) (`STH_federation_story.1122`) - via option 2 "\[skorr_jihad_leader.GetName\] to take the lead."

## Triggers (1)

Events this event fires:

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1130.md) (`STH_federation_story.1130`) - from option 1

## Event Chain

Part of a chain of 47 events linked by triggering. Chain start: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`)
- depth 1: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1101.md) (`STH_federation_story.1101`)
- depth 2: [TChar's Jihad](https://www.stnewhorizons.org/ai/events/STH_federation_story.1144.md) (`STH_federation_story.1144`)
- depth 3: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1134.md) (`STH_federation_story.1134`)
- depth 4: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1130.md) (`STH_federation_story.1130`)
- depth 5: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1128.md) (`STH_federation_story.1128`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
