# Mission to Ba'ku

- **Type:** Event
- **ID:** `STH_archaeology_events.24`
- **Listed in:** [Events > STH_archaeology_events](https://www.stnewhorizons.org/ai/events/groups/sth-archaeology-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_archaeology_events&selectedEvent=STH_archaeology_events.24](https://www.stnewhorizons.org/events.html?namespace=STH_archaeology_events&selectedEvent=STH_archaeology_events.24)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_archaeology_events` (faction: generic, category: misc, 31 events)
- **Title:** Mission to Ba'ku (text key `STH_archaeology_events.24.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_baku_briar_patch` ([image](https://www.stnewhorizons.org/pictures/baku_briar_patch.webp))
- **Source file:** `STH_archaeology_events.txt`

## Description

The observation team led by \[Leader.GetName\] have sent back an interesting report on the local residents of the planet, there has been clear evidence that prolonged resident beneath the Metaphasic radiation of the planets ring structure has enhanced the Ba'ku's cognitive abilities. The levels of focus and mental discipline shown by the Ba'ku mirrors even the most advanced telepathic species of the Alpha Quadrant, one scientist hypothesized that they might even be able to manipulate other perception of time itself.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Continue the mission.

## Option 1 of 1: Continue the mission.

Button text key: `STH_archaeology_events.24.a`

### Effects

- **The leader:**
  - +100 Add Experience

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
