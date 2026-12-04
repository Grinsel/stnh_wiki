# The Mycelial Network

- **Type:** Event
- **ID:** `STH_federation_story.805`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.805](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.805)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** The Mycelial Network (text key `STH_federation_story.805.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:spore_drive_ship_tardigrade`
- **Picture:** `sth_GFX_evt_ussGlenn` ([image](https://www.stnewhorizons.org/pictures/ussGlenn.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

After hours searching the \[From.Fleet.GetName\], the away team have identified the source of the catastrophe. Logs show that the \[From.Fleet.GetName\] hit a Hawking radiation firewall when exiting the mycelial plane, causing the drive to spin out and cause extreme helical torsion.

Before the team was able to download the required sensor logs to prevent further incidents in future, they were attacked by a creature described over the communicator as resembling a giant tardigrade.

Responding with hostility, the creature chased the away team into the engine room where phaser fire appears to have triggered a core breach in the ship's conventional warp drive.

The \[From.Fleet.GetName\], her crew and the away team were all destroyed in the ensuing explosion.

## Options (1)

1. This is a disaster!

## Option 1 of 1: This is a disaster!

Button text key: `STH_federation_story.805.a`

### Effects

- Small Fixed Influence Cost: **yes**
- **Target "spore drive ship tardigrade":**
  - Destroy Ship: This

## After Effects

Executed after the player has picked an option (whichever it is):

- Clear Global Event Target: Spore Drive Ship No Tardigrade
- Clear Global Event Target: Spore Drive Ship Tardigrade
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_control.1](https://www.stnewhorizons.org/ai/events/STH_control.1.md) after 400 days (random delay up to 60 days)

## Triggered By (1)

Events that fire this event:

- [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.803.md) (`STH_federation_story.803`) - via option 1 "Send the away team."

## Triggers (1)

Events this event fires:

- [Breakthrough in AI Tech](https://www.stnewhorizons.org/ai/events/STH_control.1.md) (`STH_control.1`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [`STH_control.0`](https://www.stnewhorizons.org/ai/events/STH_control.0.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_control.0`](https://www.stnewhorizons.org/ai/events/STH_control.0.md)
- depth 1: [Breakthrough in AI Tech](https://www.stnewhorizons.org/ai/events/STH_control.1.md) (`STH_control.1`)
- depth 2: [`STH_control.2`](https://www.stnewhorizons.org/ai/events/STH_control.2.md)
- depth 3: [Control Program](https://www.stnewhorizons.org/ai/events/STH_control.20.md) (`STH_control.20`)
- depth 3: [`STH_control.5`](https://www.stnewhorizons.org/ai/events/STH_control.5.md)
- depth 4: [Trouble at Research Base](https://www.stnewhorizons.org/ai/events/STH_control.6.md) (`STH_control.6`)
- depth 2: [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.804.md) (`STH_federation_story.804`)
- depth 2: [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.805.md) (`STH_federation_story.805`) <- **this event**
- depth 3: [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.803.md) (`STH_federation_story.803`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
