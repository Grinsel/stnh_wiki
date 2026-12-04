# The Phage

- **Type:** Event
- **ID:** `STH_vidiian_story.13`
- **Listed in:** [Events > STH_vidiian_story](https://www.stnewhorizons.org/ai/events/groups/sth-vidiian-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vidiian_story&selectedEvent=STH_vidiian_story.13](https://www.stnewhorizons.org/events.html?namespace=STH_vidiian_story&selectedEvent=STH_vidiian_story.13)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vidiian_story` (faction: vidiian, category: story, 12 events)
- **Title:** The Phage (text key `STH_vidiian_story.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_thePhageProject2` ([image](https://www.stnewhorizons.org/pictures/thePhageProject2.webp))
- **Source file:** `STH_vidiian_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Reports are coming in from our assets in \[From.GetName\] space indicating that a cure to the devastating Phage virus has been created.

The Vidiians have shaped their society around a unwavering search for a cure which \[From.GetSpeciesAdj\] scientists appear to have cured. \[Root.GetName\] analysts believe that without the burden of the Phage, they may return to their once peaceful ways.

**Condition** (this text is used if):

- **Not:** Species class is **Humanoid**

## Description variant 2 of 2

Reports are coming in from our assets in \[From.GetName\] space indicating that a cure to the devastating Phage virus has been created.

The \[Root.GetSpeciesName\] people have shaped a society around the unwavering search for a cure, but the good work of the \[From.GetName\] has set us free.

**Condition** (this text is used if):

- Species class is **Humanoid**

## Options (4)

1. Good for them.
2. This does not affect us.
3. A shame...
4. A shame...

## Option 1 of 4: Good for them.

Button text key: `STH_vidiian_story.13.a`

### Shows if

The option is only shown if:

- **Not:** Species class is **Humanoid**

## Option 2 of 4: This does not affect us.

Button text key: `STH_vidiian_story.13.b`

### Shows if

The option is only shown if:

- **Not:** Species class is **Humanoid**

## Option 3 of 4: A shame...

Button text key: `STH_vidiian_story.13.c`

### Shows if

The option is only shown if:

- **Not:** Species class is **Humanoid**

## Option 4 of 4: A shame...

Button text key: `STH_vidiian_story.13.c`

### Shows if

The option is only shown if:

- Species class is **Humanoid**

## Triggered By (1)

Events that fire this event:

- [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.12.md) (`STH_vidiian_story.12`) - via option 1 "This is a momentous day!"

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 16.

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
- depth 15: [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.12.md) (`STH_vidiian_story.12`)
- depth 16: [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.13.md) (`STH_vidiian_story.13`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
