# Escape to the mountains

- **Type:** Event
- **ID:** `STH_sona_story.22`
- **Listed in:** [Events > STH_sona_story](https://www.stnewhorizons.org/ai/events/groups/sth-sona-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.22](https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.22)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_sona_story` (faction: generic, category: story, 26 events)
- **Title:** Escape to the mountains (text key `STH_sona_story.22.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_baku_exodus` ([image](https://www.stnewhorizons.org/pictures/baku_exodus.webp))
- **Source file:** `STH_sona_story_events.txt`

## Description

As the caravan of Ba'ku makes its slow way through the mountains, the tactic appears to be working. However, the Son'a are determined to complete their mission and deploy tagging drones. Despite the fierce resistance from \[insurrection_leader2.GetName\] and their team are many Ba'ku are hit by the small darts and transported to the holding cells on the Son'a vessels in orbit. \[insurrection_leader2.GetName\] can only hope the message got out in time.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"insurrection_escape_mountains"*
- Set global flag *"insurrection_escape_mountains"*

## Options (1)

1. We have done all we can here.

## Option 1 of 1: We have done all we can here.

Button text key: `STH_sona_story.22.a`

### Effects

- ***Behind the scenes:***
  - **The fleet:**
    - **The leader:**
      - +50 Add Experience
  - **Pick a random country:**
    - **Where:**
      - Country flag *"sona_command"* is set
    - Trigger event [STH_sona_story.24](https://www.stnewhorizons.org/ai/events/STH_sona_story.24.md) after 1 days

### Triggers events

- [Baku Village secured](https://www.stnewhorizons.org/ai/events/STH_sona_story.24.md) (`STH_sona_story.24`)

## Triggered By (1)

Events that fire this event:

- [To satisfy the demands of a large one...](https://www.stnewhorizons.org/ai/events/STH_sona_story.21.md) (`STH_sona_story.21`) - via option 1 "Escape to the mountains."

## Triggers (1)

Events this event fires:

- [Baku Village secured](https://www.stnewhorizons.org/ai/events/STH_sona_story.24.md) (`STH_sona_story.24`) - from option 1

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md)
- depth 1: [Fountain of Youth](https://www.stnewhorizons.org/ai/events/STH_sona_story.2.md) (`STH_sona_story.2`)
- depth 2: [Joint Venture within the Briar Patch](https://www.stnewhorizons.org/ai/events/STH_sona_story.3.md) (`STH_sona_story.3`)
- depth 3: [The Ba'ku mission has been approved](https://www.stnewhorizons.org/ai/events/STH_sona_story.4.md) (`STH_sona_story.4`)
- depth 4: [`STH_sona_story.19`](https://www.stnewhorizons.org/ai/events/STH_sona_story.19.md)
- depth 5: [TIme to get rid of the Baku](https://www.stnewhorizons.org/ai/events/STH_sona_story.16.md) (`STH_sona_story.16`)
- depth 6: [It doesn't have to take centuries to learn](https://www.stnewhorizons.org/ai/events/STH_sona_story.20.md) (`STH_sona_story.20`)
- depth 7: [To satisfy the demands of a large one...](https://www.stnewhorizons.org/ai/events/STH_sona_story.21.md) (`STH_sona_story.21`)
- depth 8: [Escape to the mountains](https://www.stnewhorizons.org/ai/events/STH_sona_story.22.md) (`STH_sona_story.22`) <- **this event**

## Flags set by this event

`insurrection_escape_mountains`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
