# Soul of Alar

- **Type:** Event
- **ID:** `STH_federation_story.1102`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1102](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1102)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Soul of Alar (text key `STH_federation_story.1102.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_skorrJihad2` ([image](https://www.stnewhorizons.org/pictures/skorrJihad2.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Having arrived at \[From.From.GetName\] \[skorr_jihad_leader.GetName\] has joined a cross-species team assigned to hunt down the Soul of Alar, which has been detected on a moon in the L'Karedari system.

Tchar, Prince of Skorr and Master of the Eyrie leads the mission. The reptilian engineer Sord, insectoid thief Em/3/Green, the humanoid huntress Lara and the Tholian Tzscci having also been recruited and introduced to each other, the team prepare to depart.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - **The leader:**
    - Set variable *"skorr_jihad_leader_health"* = 100
    - Set leader flag *"skorr_jihad_leader"*
    - Remember this globally as target *"skorr_jihad_leader"*
  - Exile leader as: skorr_jihad_leader

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_federation_story.1102.a`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [STH_federation_story.1103](https://www.stnewhorizons.org/ai/events/STH_federation_story.1103.md) after 28 days (random delay up to 7 days)

### Triggers events

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1103.md) (`STH_federation_story.1103`)

## Triggers (1)

Events this event fires:

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1103.md) (`STH_federation_story.1103`) - from option 1

## Event Chain

Part of a chain of 47 events linked by triggering. Chain start: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`); this event is at depth 13.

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
- depth 11: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1104.md) (`STH_federation_story.1104`)
- depth 12: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1103.md) (`STH_federation_story.1103`)
- depth 13: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1102.md) (`STH_federation_story.1102`) <- **this event**

## Flags set by this event

`skorr_jihad_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
