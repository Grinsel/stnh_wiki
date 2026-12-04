# Minor Artifacts Discovered

- **Type:** Event
- **ID:** `ancrel.8210`
- **Listed in:** [Events > ancrel](https://www.stnewhorizons.org/ai/events/groups/ancrel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8210](https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8210)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `ancrel` (faction: generic, category: misc, 40 events)
- **Title:** Minor Artifacts Discovered (text key `ancrel.8080.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_ancient_artifact` ([image](https://www.stnewhorizons.org/pictures/ancient_artifact.webp))
- **Source file:** `ancient_relics_random_site_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Our continued study of the remnants of the station in the \[fromfrom.planet.system.GetName\] system has unearthed a small cache of antique objects. Chief archaeologist \[root.leader.GetName\] has identified several minor artifacts among them.

## Description variant 2 of 2

A section of the station's walls suddenly collapsed as our \[Root.Owner.GetArchaeologistPlural\] were investigating a nearby console. This proved a fortuitous event however, as a hidden compartment concealing several minor artifacts was revealed.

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
