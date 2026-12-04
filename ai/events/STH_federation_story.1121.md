# Soul of Alar

- **Type:** Event
- **ID:** `STH_federation_story.1121`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1121](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1121)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Soul of Alar (text key `STH_federation_story.1121.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_skorrJihad4` ([image](https://www.stnewhorizons.org/pictures/skorrJihad4.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The valley appears safe, but after several miles through it's clear the team are being stalked by predators lurking in the shadows.

Lara, a skilled huntress, offers to lead the team forward. The end of the valley is close when a pack of cat-like creatures attack. Using the few weapons remaining the team is able to drive them back, but not before one pins \[skorr_jihad_leader.GetName\] to the floor and scratching at \[skorr_jihad_leader.GetHerHis\] face.

As it raises its claws to tear at \[skorr_jihad_leader.GetName\]'s throat the creature screams in pain before being vaporised by a bolt from Lara's now depleted Skorr-issued energy weapon.

Reaching the valley exit, a glacial field extends as far as the eye can see, while a tower stands tall on the edge of the horizon. Tricorders indicate the Soul to be located within.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set variable *"skorr_jihad_leader_health"* = -40

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_federation_story.1121.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_federation_story.1122](https://www.stnewhorizons.org/ai/events/STH_federation_story.1122.md) after 28 days (random delay up to 7 days)

### Triggers events

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1122.md) (`STH_federation_story.1122`)

## Triggered By (1)

Events that fire this event:

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1117.md) (`STH_federation_story.1117`) - via option 2 "Take the valley."

## Triggers (1)

Events this event fires:

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1122.md) (`STH_federation_story.1122`) - from option 1

## Event Chain

Part of a chain of 47 events linked by triggering. Chain start: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`)
- depth 1: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1101.md) (`STH_federation_story.1101`)
- depth 2: [TChar's Jihad](https://www.stnewhorizons.org/ai/events/STH_federation_story.1144.md) (`STH_federation_story.1144`)
- depth 3: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1134.md) (`STH_federation_story.1134`)
- depth 4: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1130.md) (`STH_federation_story.1130`)
- depth 5: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1123.md) (`STH_federation_story.1123`)
- depth 6: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1122.md) (`STH_federation_story.1122`)
- depth 7: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1121.md) (`STH_federation_story.1121`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
