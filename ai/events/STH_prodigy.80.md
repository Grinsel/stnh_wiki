# Let Sleeping Borg Lie

- **Type:** Event
- **ID:** `STH_prodigy.80`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.80](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.80)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** Let Sleeping Borg Lie (text key `STH_prodigy.80.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_borgTMPEra` ([image](https://www.stnewhorizons.org/pictures/borgTMPEra.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description

As the crew debate options to remove the Living Construct from the Protostar, their scanners detect the presence of a large dormant Cuboid ship, which their Training Hologram identifies as a Borg Cube. Excited by the prospect of using the advanced technology of the Borg to defeat the Construct the crew prepare to board the Borg vessel.

## Options (2)

1. It is worth the risk.
2. This plan is too risky.

## Option 1 of 2: It is worth the risk.

Button text key: `STH_prodigy.80.a`

### Effects

- Trigger event [STH_prodigy.81](https://www.stnewhorizons.org/ai/events/STH_prodigy.81.md) after 1 days

## Option 2 of 2: This plan is too risky.

Button text key: `STH_prodigy.80.b`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Set country flag *"prodigy_sleeping_no_zero"*

### Flags set

`prodigy_sleeping_no_zero`

## Flags set by this event

`prodigy_sleeping_no_zero`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
