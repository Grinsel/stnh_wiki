# Murf's Metamurfphosis

- **Type:** Event
- **ID:** `STH_prodigy.66`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.66](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.66)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** Murf's Metamurfphosis (text key `STH_prodigy.66.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_prodigy_crew` ([image](https://www.stnewhorizons.org/pictures/prodigy_crew.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description

After a few days of Murf acting strangely the young crew finds the young alien cocooned in a shell of his own making, clearly undergoing some form of metamorphosis!

With no one knowing the outcome this could pose a risk to the ship.

## Options (2)

1. Care for Murf.
2. The risk is too high.

## Option 1 of 2: Care for Murf.

Button text key: `STH_prodigy.66.a`

### Effects

- Trigger event [STH_prodigy.63](https://www.stnewhorizons.org/ai/events/STH_prodigy.63.md) after 1 days

## Option 2 of 2: The risk is too high.

Button text key: `STH_prodigy.66.b`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Set country flag *"prodigy_murf_died"*

### Flags set

`prodigy_murf_died`

## Flags set by this event

`prodigy_murf_died`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
