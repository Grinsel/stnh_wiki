# The Phage

- **Type:** Event
- **ID:** `STH_vidiian_story.12`
- **Listed in:** [Events > STH_vidiian_story](https://www.stnewhorizons.org/ai/events/groups/sth-vidiian-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vidiian_story&selectedEvent=STH_vidiian_story.12](https://www.stnewhorizons.org/events.html?namespace=STH_vidiian_story&selectedEvent=STH_vidiian_story.12)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vidiian_story` (faction: vidiian, category: story, 12 events)
- **Title:** The Phage (text key `STH_vidiian_story.12.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_vidiian_story_events.txt`

## Description

Good news, \[Root.GetRulerTitle\] \[Root.GetRulerName\]! We have successfully cured the Phage that has been plaguing the Vidiians for millennia. Our cure is 100% effective and ready for immediate distribution across the galaxy.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"phageCure"*
- Vidiian Phage Cured: **yes**
- **Every Galaxy Species:**
  - **Where:**
    - Has trait **The Phage**
  - **Modify Species:**
    - Species: This
    - Lose trait: **The Phage**
- **For every country:**
  - **For every owned leader:**
    - Lose trait: **The Phage**
  - **Every Pool Leader:**
    - Lose trait: **The Phage**

## Options (1)

1. This is a momentous day!

## Option 1 of 1: This is a momentous day!

Button text key: `STH_vidiian_story.12.a`

### Effects

- **Response text:** We will transmit the details of the cure to all medical stations immediately.
- ***Behind the scenes:***
  - Trigger event [STH_vidiian_story.14](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.14.md) after 90 days (random delay up to 30 days)
  - **For every country:**
    - **Where:**
      - Species class is **Humanoid**
    - Trigger event [STH_vidiian_story.6](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.6.md) after 90 days (random delay up to 30 days)
  - **For every country:**
    - **Where:**
      - Has communications with The root scope
      - Is Borg Empire: **no**
      - **Not:** Is the same as The root scope
    - Trigger event [STH_vidiian_story.13](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.13.md) after 10 days (random delay up to 3 days)

### Triggers events

- [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.6.md) (`STH_vidiian_story.6`)
- [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.13.md) (`STH_vidiian_story.13`)
- [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.14.md) (`STH_vidiian_story.14`)

## Triggered By (1)

Events that fire this event:

- [`STH_vidiian_story.15`](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.15.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.6.md) (`STH_vidiian_story.6`) - from option 1
- [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.13.md) (`STH_vidiian_story.13`) - from option 1
- [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.14.md) (`STH_vidiian_story.14`) - from option 1

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 15.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [Aunt Adah's Farm](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) (`STH_caretaker.11`)
- depth 3: [An intervention](https://www.stnewhorizons.org/ai/events/STH_caretaker.13.md) (`STH_caretaker.13`)
- depth 4: [A debt that can never be repaid](https://www.stnewhorizons.org/ai/events/STH_caretaker.14.md) (`STH_caretaker.14`)
- depth 5: [`STH_caretaker.15`](https://www.stnewhorizons.org/ai/events/STH_caretaker.15.md)
- depth 6: [Incoming Transmission from \[delta_quadrant_hostile_1.GetSpeciesName\].](https://www.stnewhorizons.org/ai/events/STH_caretaker.16.md) (`STH_caretaker.16`)
- depth 7: [`STH_caretaker.21`](https://www.stnewhorizons.org/ai/events/STH_caretaker.21.md)
- depth 8: [Ship Destroyed](https://www.stnewhorizons.org/ai/events/STH_caretaker.1000.md) (`STH_caretaker.1000`)
- depth 9: [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.102.md) (`STH_caretaker.102`)
- depth 10: [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.101.md) (`STH_caretaker.101`)
- depth 11: [Cold Fires](https://www.stnewhorizons.org/ai/events/STH_caretaker.100.md) (`STH_caretaker.100`)
- depth 12: [The Phage](https://www.stnewhorizons.org/ai/events/STH_caretaker.91.md) (`STH_caretaker.91`)
- depth 13: [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.4.md) (`STH_vidiian_story.4`)
- depth 14: [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.6.md) (`STH_vidiian_story.6`)
- depth 15: [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.12.md) (`STH_vidiian_story.12`) <- **this event**

## Flags set by this event

`phageCure`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
