# Strange Ship sighted

- **Type:** Event
- **ID:** `STH_undine_story.2000`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.2000](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.2000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** Strange Ship sighted (text key `STH_undine_story.2000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_gomtuu` ([image](https://www.stnewhorizons.org/pictures/gomtuu.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

Our scouts have sensed a strange vessel travelling slowly through Fluidic Space, it has intruded on our space and we should investigate to ensure that the intretity of our realm is not at risk.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- **None of these:**
  - Country flag *"undine_gomtuu_complete"* is set
  - Country flag *"undine_gomtuu_reject"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"undine_gomtuu_arrived"*
- Set country flag *"undine_gomtuu_visit"*
- **Pick a random owned planet:**
  - **Where:**
    - Is not a colony
  - **The planet:**
    - Set Carrier Flag: UndineGomtuuPlanet
  - Remember this as target *"UndineGomtuuPlanet"*

## Options (2)

1. Track down its location.
2. We have better things to do.

## Option 1 of 2: Track down its location.

Button text key: `STH_undine_story.2000.a`

### Effects

- Trigger event [STH_undine_story.2001](https://www.stnewhorizons.org/ai/events/STH_undine_story.2001.md) after 20 days (random delay up to 5 days)

### Triggers events

- [Strange Ship sighted](https://www.stnewhorizons.org/ai/events/STH_undine_story.2001.md) (`STH_undine_story.2001`)

## Option 2 of 2: We have better things to do.

Button text key: `STH_undine_story.2000.b`

### Effects

- Set country flag *"undine_gomtuu_complete"*
- Set country flag *"undine_gomtuu_reject"*

### Flags set

`undine_gomtuu_complete`, `undine_gomtuu_reject`

## Triggered By (1)

Events that fire this event:

- [Victory](https://www.stnewhorizons.org/ai/events/STH_undine_story.87.md) (`STH_undine_story.87`) - via option 1 "Send in the investigating units."

## Triggers (1)

Events this event fires:

- [Strange Ship sighted](https://www.stnewhorizons.org/ai/events/STH_undine_story.2001.md) (`STH_undine_story.2001`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Victory](https://www.stnewhorizons.org/ai/events/STH_undine_story.87.md) (`STH_undine_story.87`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Victory](https://www.stnewhorizons.org/ai/events/STH_undine_story.87.md) (`STH_undine_story.87`)
- depth 1: [Strange Ship sighted](https://www.stnewhorizons.org/ai/events/STH_undine_story.2000.md) (`STH_undine_story.2000`) <- **this event**
- depth 2: [Strange Ship sighted](https://www.stnewhorizons.org/ai/events/STH_undine_story.2001.md) (`STH_undine_story.2001`)

## Flags set by this event

`undine_gomtuu_arrived`, `undine_gomtuu_complete`, `undine_gomtuu_reject`, `undine_gomtuu_visit`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
