# Update from \[FROM.GetName\]

- **Type:** Event
- **ID:** `STH_borg_story.131`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.131](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.131)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Update from \[FROM.GetName\] (text key `STH_borg_story.130.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgPlanet1` ([image](https://www.stnewhorizons.org/pictures/borgPlanet1.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Central Nexus is 84% complete. All major population centers have been secured. Total assimilation of \[FROM.owner_species.GetBorgSpecies\] presence on the surface estimated in 115 cycles.

## Description variant 2 of 2

\[FROM.GetName\] is nearly lost to us. Our last contact with local defenses was over a week ago. We must face the possibility that all resistance on the surface has been eradicated. If we are going to do something to stop the assimilation of our homeworld, it must be now.

## Trigger Conditions

The event can only fire if:

- Global flag *"borg_invasion_ongoing"* is set

## Options (2)

1. Return to primary operations.
2. This is our last chance!

## Option 1 of 2: Return to primary operations.

Button text key: `BORG_UNDERSTOOD`

### Shows if

The option is only shown if:

- Is the same as Target "borgCollective"

## Option 2 of 2: This is our last chance!

Button text key: `STH_borg_story.131.a`

### Shows if

The option is only shown if:

- Is the same as Target "borg target invasion"

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
