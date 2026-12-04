# Soul of Alar

- **Type:** Event
- **ID:** `STH_federation_story.1112`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1112](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1112)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Soul of Alar (text key `STH_federation_story.1112.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_skorrJihad3` ([image](https://www.stnewhorizons.org/pictures/skorrJihad3.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The lava river is shallow and Tzscci is able to stand fully extended in it, her environmental suit drinking the heat and conserving energy that would have been pumped into its interior environment.

Metres from the edge of the bank Tzscci's footing slips and the skimmer falls from the grasp of her mechanically augmented arms, the rear of the vehicle plunging into the lava.

The team barely have enough time to exit the front of the skimmer, using Tzscci as a stepping stone to the bank.

As Tzscci emerges from the lava, the sudden drop in temperature cracks a power line in her environmental suit's rear leg, exposing her to Yoali's atmosphere. Shuddering wildly, Tzscci's crystal structure turns a deep blue before shattering into thousands of pieces.

The team have crossed the river, but the skimmer and supplies have been lost and Tzscci has been killed.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"skorr_jihad_companion_2_dead"*

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_federation_story.1112.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_federation_story.1117](https://www.stnewhorizons.org/ai/events/STH_federation_story.1117.md) after 28 days (random delay up to 7 days)

### Triggers events

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1117.md) (`STH_federation_story.1117`)

## Triggered By (1)

Events that fire this event:

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1109.md) (`STH_federation_story.1109`) - via option 1 "Follow Tzscci's plan."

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
- depth 9: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1112.md) (`STH_federation_story.1112`) <- **this event**

## Flags set by this event

`skorr_jihad_companion_2_dead`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
