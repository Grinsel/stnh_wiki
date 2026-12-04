# The Mycelial Network

- **Type:** Event
- **ID:** `STH_federation_story.803`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.803](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.803)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** The Mycelial Network (text key `STH_federation_story.803.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:spore_drive_ship_tardigrade`
- **Picture:** `sth_GFX_evt_ussGlenn` ([image](https://www.stnewhorizons.org/pictures/ussGlenn.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The \[From.Fleet.GetName\] appears dead in space, her hull twisted in places in strange spiral patterns.

\[Root.Owner.GetCaptainTitle\] \[Root.Fleet.Leader.GetName\] is left with two choices; to scuttle the \[From.Fleet.GetName\] and thus ensure the secrets of her Spore Drive will not fall into enemy hands, or risk an away team to discovery what went wrong on the ship.

## Options (2)

1. Send the away team.
2. Scuttle the ship.

## Option 1 of 2: Send the away team.

Button text key: `STH_federation_story.803.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **80:**
      - **The owner:**
        - Trigger event [STH_federation_story.804](https://www.stnewhorizons.org/ai/events/STH_federation_story.804.md) after 20 days (random delay up to 10 days)
    - **20:**
      - **The owner:**
        - Trigger event [STH_federation_story.805](https://www.stnewhorizons.org/ai/events/STH_federation_story.805.md) after 20 days (random delay up to 10 days)

### Triggers events

- [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.804.md) (`STH_federation_story.804`)
- [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.805.md) (`STH_federation_story.805`)

## Option 2 of 2: Scuttle the ship.

Button text key: `STH_federation_story.803.b`

### Effects

- **Target "spore drive ship tardigrade":**
  - Destroy Ship: This
- **The owner:**
  - Gain Minerals +250

## Triggers (2)

Events this event fires:

- [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.804.md) (`STH_federation_story.804`) - from option 1
- [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.805.md) (`STH_federation_story.805`) - from option 1

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [`STH_control.0`](https://www.stnewhorizons.org/ai/events/STH_control.0.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_control.0`](https://www.stnewhorizons.org/ai/events/STH_control.0.md)
- depth 1: [Breakthrough in AI Tech](https://www.stnewhorizons.org/ai/events/STH_control.1.md) (`STH_control.1`)
- depth 2: [`STH_control.2`](https://www.stnewhorizons.org/ai/events/STH_control.2.md)
- depth 3: [Control Program](https://www.stnewhorizons.org/ai/events/STH_control.20.md) (`STH_control.20`)
- depth 3: [`STH_control.5`](https://www.stnewhorizons.org/ai/events/STH_control.5.md)
- depth 4: [Trouble at Research Base](https://www.stnewhorizons.org/ai/events/STH_control.6.md) (`STH_control.6`)
- depth 2: [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.804.md) (`STH_federation_story.804`)
- depth 2: [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.805.md) (`STH_federation_story.805`)
- depth 3: [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.803.md) (`STH_federation_story.803`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
