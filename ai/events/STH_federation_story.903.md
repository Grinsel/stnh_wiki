# Contact lost with \[wok_ship.GetName\]

- **Type:** Event
- **ID:** `STH_federation_story.903`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.903](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.903)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Contact lost with \[wok_ship.GetName\] (text key `STH_federation_story.903.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_nebula1` ([image](https://www.stnewhorizons.org/pictures/nebula1.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

We have lost contact with \[wok_ship.GetName\], the ship failed to check in whilst investigating the planet they were sent to check.

The project manager at the Genesis research station has report that communications in the area are problematic and that they will send a docked vessel to investigate once they can pull together a skeleton crew.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"wok_ship"*

## Options (1)

1. Request an update shortly.

## Option 1 of 1: Request an update shortly.

Button text key: `STH_federation_story.903.a`

### Effects

- **Randomly choose one of:**
  - **70:**
    - **The leader:**
      - -50 Add Experience
      - Unassign leader
  - **30:**
    - **Kill leader:**
      - Show Notification: **no**
- **The owner:**
  - Trigger event [STH_federation_story.915](https://www.stnewhorizons.org/ai/events/STH_federation_story.915.md) after 30 days (random delay up to 10 days)

### Triggers events

- [Incoming Hail](https://www.stnewhorizons.org/ai/events/STH_federation_story.915.md) (`STH_federation_story.915`)

## Triggers (1)

Events this event fires:

- [Incoming Hail](https://www.stnewhorizons.org/ai/events/STH_federation_story.915.md) (`STH_federation_story.915`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Contact lost with \[wok_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_federation_story.903.md) (`STH_federation_story.903`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Contact lost with \[wok_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_federation_story.903.md) (`STH_federation_story.903`) <- **this event**
- depth 1: [Incoming Hail](https://www.stnewhorizons.org/ai/events/STH_federation_story.915.md) (`STH_federation_story.915`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
