# Soul of Alar

- **Type:** Event
- **ID:** `STH_federation_story.1134`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1134](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1134)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Soul of Alar (text key `STH_federation_story.1134.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_skorrJihad6` ([image](https://www.stnewhorizons.org/pictures/skorrJihad6.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

\[skorr_jihad_leader.GetName\] opens the control panel and scatters a dozen components of alien design across the dark floor.

'Perhaps a quantum alignment coupler could work to trigger the unlock mechanism,' TChar says.

Following the advice, \[skorr_jihad_leader.GetName\] opens the casing of \[skorr_jihad_leader.GetHerHis\] energy weapon and uses the coupler within to bridge several of the panel's components.

In minutes the control panel is reassembled and the room is illuminated by bright green lights.

A spotlight falls upon the team, growing in intensity. Turning, \[skorr_jihad_leader.GetName\] sees TChar fleeing the light, moments before the illuminated area erupts in a burst of disruptor energy.

The team, save TChar are vaporised. The mission has failed.

## Options (1)

1. This is a disaster!

## Option 1 of 1: This is a disaster!

Button text key: `STH_federation_story.1134.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_federation_story.1144](https://www.stnewhorizons.org/ai/events/STH_federation_story.1144.md) after 360 days (random delay up to 90 days)

### Triggers events

- [TChar's Jihad](https://www.stnewhorizons.org/ai/events/STH_federation_story.1144.md) (`STH_federation_story.1144`)

## Triggered By (1)

Events that fire this event:

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1130.md) (`STH_federation_story.1130`) - via option 3 "Use \[skorr_jihad_leader.GetName\] to open the door."

## Triggers (1)

Events this event fires:

- [TChar's Jihad](https://www.stnewhorizons.org/ai/events/STH_federation_story.1144.md) (`STH_federation_story.1144`) - from option 1

## Event Chain

Part of a chain of 47 events linked by triggering. Chain start: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`)
- depth 1: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1101.md) (`STH_federation_story.1101`)
- depth 2: [TChar's Jihad](https://www.stnewhorizons.org/ai/events/STH_federation_story.1144.md) (`STH_federation_story.1144`)
- depth 3: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1134.md) (`STH_federation_story.1134`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
