# They went back and assimilated Earth

- **Type:** Event
- **ID:** `STH_borg_story.73`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.73](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.73)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** They went back and assimilated Earth (text key `STH_borg_story.73.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_borgPlanet1` ([image](https://www.stnewhorizons.org/pictures/borgPlanet1.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

The celebration at the destruction of the Borg ship was short lived, a small spherical ship emerged from the wreckage of the dying Cube and sped towards Earth, creating a temporal anomaly in its wake. Sensors from the nearest vessel indicated that a Temporal Vortex has formed around the planet. Scans indicate that the once blue world is dark and grey and populated by approximately nine billion lifeforms. ...All Borg!

The choice is clear, we must send a ship through the Vortex and repair the damage that has been done, before it is too late.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"first_contact_complete"* is set

## Options (2)

1. Send a ship through the vortex.
2. Ignore the problem.

## Option 1 of 2: Send a ship through the vortex.

Button text key: `STH_borg_story.73.a`

### Effects

- **Enable special project:**
  - Name: Follow the Borg back in time
  - Location: Root.Capital Scope

## Option 2 of 2: Ignore the problem.

Button text key: `STH_borg_story.73.b`

### Effects

- Trigger event [STH_borg_story.112](https://www.stnewhorizons.org/ai/events/STH_borg_story.112.md) after 3 days

### Triggers events

- [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.112.md) (`STH_borg_story.112`)

## Triggered By (1)

Events that fire this event:

- [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.112.md) (`STH_borg_story.112`) - from option 2

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`)
- depth 1: [They went back and assimilated Earth](https://www.stnewhorizons.org/ai/events/STH_borg_story.73.md) (`STH_borg_story.73`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
