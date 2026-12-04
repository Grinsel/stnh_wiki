# Update from \[FROM.GetName\]

- **Type:** Event
- **ID:** `STH_borg_story.130`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.130](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.130)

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

Central Nexus is 47% complete. Tactical drone assets on \[FROM.GetName\] have captured 38% of the planet's population centers. Total assimilation of \[FROM.owner_species.GetBorgSpecies\] presence on the surface estimated in 245 cycles.

## Description variant 2 of 2

Reports from \[FROM.GetName\] are grim. Local defenders have fallen back on all fronts and are attempting to resist using guerilla tactics, but the Borg are simply too numerous. We estimate the Borg Central Nexus facility on the surface is almost halfway complete. Something must be done soon or we will lose the planet.

## Trigger Conditions

The event can only fire if:

- Global flag *"borg_invasion_ongoing"* is set

## Options (2)

1. Return to primary operations.
2. We must hurry to defend our homeworld.

## Option 1 of 2: Return to primary operations.

Button text key: `BORG_UNDERSTOOD`

### Shows if

The option is only shown if:

- Is the same as Target "borgCollective"

## Option 2 of 2: We must hurry to defend our homeworld.

Button text key: `STH_borg_story.130.a`

### Shows if

The option is only shown if:

- Is the same as Target "borg target invasion"

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
