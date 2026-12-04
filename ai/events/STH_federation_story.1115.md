# Soul of Alar

- **Type:** Event
- **ID:** `STH_federation_story.1115`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1115](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1115)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Soul of Alar (text key `STH_federation_story.1115.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_skorrJihad3` ([image](https://www.stnewhorizons.org/pictures/skorrJihad3.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Sord's efforts to counter the gravitic inhibitor field are partially successful, and the skimmer appears able to cross the lava with the full team aboard.

Metres from the edge of the bank the skimmer registers a surge in the inhibitor field as one of the nearby red crystals falls into the lava.

The team barely have enough time to exit the front of the skimmer, using Tzscci in her environmental suit as a stepping stone to the bank.

Noticing several warnings on the Tholian's environment suit exterior display, \[skorr_jihad_leader.GetName\] urges Tzscci to double the power to her suit's structural integrity field to prevent a breach when she emerges from the lava river. On the bank, the grateful Tholian vows to repay \[skorr_jihad_leader.GetName\]'s vigilance, cursing her own inattentiveness.

The team have crossed the river, but the skimmer and supplies have been lost.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set variable *"skorr_jihad_leader_health"* = 20

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_federation_story.1115.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_federation_story.1117](https://www.stnewhorizons.org/ai/events/STH_federation_story.1117.md) after 28 days (random delay up to 7 days)

### Triggers events

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1117.md) (`STH_federation_story.1117`)

## Triggered By (1)

Events that fire this event:

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1109.md) (`STH_federation_story.1109`) - via option 3 "Use Sord to counter the inhibitor field."

## Triggers (1)

Events this event fires:

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1117.md) (`STH_federation_story.1117`) - from option 1

## Event Chain

Part of a chain of 47 events linked by triggering. Chain start: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`); this event is at depth 9.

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
- depth 9: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1115.md) (`STH_federation_story.1115`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
