# Soul of Alar

- **Type:** Event
- **ID:** `STH_federation_story.1108`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1108](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1108)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Soul of Alar (text key `STH_federation_story.1108.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_skorrJihad3` ([image](https://www.stnewhorizons.org/pictures/skorrJihad3.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Sord's natural engineering expertise counts for little while further boulders strike the skimmer knocking out other key systems. \[skorr_jihad_leader.GetName\] and the rest of the team fight to repair the vehicle, and with moments to spare the skimmer's antigrav nacelles are fully operational.

Entering the skimmer again, \[skorr_jihad_leader.GetName\] pushes Sord to the ground before he is struck by a rock rebounding from the skimmer's hull large enough to kill him.

The rock misses Sord, but hits \[skorr_jihad_leader.GetName\] on the leg, severely injuring \[skorr_jihad_leader.GetHerHim\].

The team continues on toward the Soul's signal, treating \[skorr_jihad_leader.GetName\]'s wound in the skimmer.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set variable *"skorr_jihad_leader_health"* = -40

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_federation_story.1108.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_federation_story.1109](https://www.stnewhorizons.org/ai/events/STH_federation_story.1109.md) after 28 days (random delay up to 7 days)

### Triggers events

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1109.md) (`STH_federation_story.1109`)

## Triggered By (1)

Events that fire this event:

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1103.md) (`STH_federation_story.1103`) - via option 2 "\[skorr_jihad_leader.GetName\] should lead the repair effort."

## Triggers (1)

Events this event fires:

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1109.md) (`STH_federation_story.1109`) - from option 1

## Event Chain

Part of a chain of 47 events linked by triggering. Chain start: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`); this event is at depth 11.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`)
- depth 1: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1101.md) (`STH_federation_story.1101`)
- depth 2: [TChar's Jihad](https://www.stnewhorizons.org/ai/events/STH_federation_story.1144.md) (`STH_federation_story.1144`)
- depth 3: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1134.md) (`STH_federation_story.1134`)
- depth 4: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1130.md) (`STH_federation_story.1130`)
- depth 5: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1123.md) (`STH_federation_story.1123`)
- depth 6: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1122.md) (`STH_federation_story.1122`)
- depth 7: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1118.md) (`STH_federation_story.1118`)
- depth 8: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1117.md) (`STH_federation_story.1117`)
- depth 9: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1110.md) (`STH_federation_story.1110`)
- depth 10: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1109.md) (`STH_federation_story.1109`)
- depth 11: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1108.md) (`STH_federation_story.1108`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
