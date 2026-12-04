# Mission to Ba'ku

- **Type:** Event
- **ID:** `STH_archaeology_events.25`
- **Listed in:** [Events > STH_archaeology_events](https://www.stnewhorizons.org/ai/events/groups/sth-archaeology-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_archaeology_events&selectedEvent=STH_archaeology_events.25](https://www.stnewhorizons.org/events.html?namespace=STH_archaeology_events&selectedEvent=STH_archaeology_events.25)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_archaeology_events` (faction: generic, category: misc, 31 events)
- **Title:** Mission to Ba'ku (text key `STH_archaeology_events.25.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_baku_briar_patch` ([image](https://www.stnewhorizons.org/pictures/baku_briar_patch.webp))
- **Source file:** `STH_archaeology_events.txt`

## Description

We have received a further update from the team in the Briar Patch. The current view from \[Leader.GetName\] is that despite their outward appearance the Baku are much older than they outwardly appear. The planet's unique radiation appears to have a regenerative effect on the population, something that seems to be of keen interest to our Son'a partners.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Continue the mission.

## Option 1 of 1: Continue the mission.

Button text key: `STH_archaeology_events.25.a`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Society Research

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
