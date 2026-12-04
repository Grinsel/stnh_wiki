# Strange Ship sighted

- **Type:** Event
- **ID:** `STH_undine_story.2001`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.2001](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.2001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** Strange Ship sighted (text key `STH_undine_story.2001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_gomtuu` ([image](https://www.stnewhorizons.org/pictures/gomtuu.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

The strange ship appears to be organic in nature, the ship does not seem to have any hostile intentions, however it is worth a further look as we could possibly gain a further biological edge from the beast.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **For any owned planet where:**
    - Has Carrier Flag: UndineGomtuuPlanet
- **Then do:**
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: UndineGomtuuPlanet
    - Remember this as target *"undine_gomtuu_location"*
- **Otherwise:**
  - **Random Galaxy Planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Planet Aundine
    - Remember this as target *"undine_gomtuu_location"*

## Options (1)

1. Send a bioship.

## Option 1 of 1: Send a bioship.

Button text key: `STH_undine_story.2001.a`

### Effects

- **Enable special project:**
  - Name: Investigate unknown ship
  - Location: Event Target:Undine Gomtuu Location

## Triggered By (1)

Events that fire this event:

- [Strange Ship sighted](https://www.stnewhorizons.org/ai/events/STH_undine_story.2000.md) (`STH_undine_story.2000`) - via option 1 "Track down its location."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Victory](https://www.stnewhorizons.org/ai/events/STH_undine_story.87.md) (`STH_undine_story.87`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Victory](https://www.stnewhorizons.org/ai/events/STH_undine_story.87.md) (`STH_undine_story.87`)
- depth 1: [Strange Ship sighted](https://www.stnewhorizons.org/ai/events/STH_undine_story.2000.md) (`STH_undine_story.2000`)
- depth 2: [Strange Ship sighted](https://www.stnewhorizons.org/ai/events/STH_undine_story.2001.md) (`STH_undine_story.2001`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
