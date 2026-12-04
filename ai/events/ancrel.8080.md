# Minor Artifacts Discovered

- **Type:** Event
- **ID:** `ancrel.8080`
- **Listed in:** [Events > ancrel](https://www.stnewhorizons.org/ai/events/groups/ancrel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8080](https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8080)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `ancrel` (faction: generic, category: misc, 40 events)
- **Title:** Minor Artifacts Discovered (text key `ancrel.8080.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_ancient_artifact` ([image](https://www.stnewhorizons.org/pictures/ancient_artifact.webp))
- **Source file:** `ancient_relics_random_site_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Our continued excavations on \[From.Planet.GetName\] have unearthed a small cache of antique objects. \[Root.GetLeaderName\] has identified several minor artifacts among them.

## Description variant 2 of 3

Some minor artifacts were recently discovered by \[Root.GetLeaderName\] at the archaeology site on \[From.Planet.GetName\]. They are currently in the process of being shipped to a secure science facility.

## Description variant 3 of 3

A section of floor at the ruins being excavated on \[From.Planet.GetName\] recently gave way, sending several of our \[Root.Owner.GetArchaeologistPlural\] tumbling down a small chasm. Fortunately they not only emerged unharmed from the incident, but they also found several minor artifacts.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- Small Artifact Reward: **yes**

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source's source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
