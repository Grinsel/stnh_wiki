# uplift.6000.name.1

- **Type:** Event
- **ID:** `uplift.6000`
- **Listed in:** [Events > uplift](https://www.stnewhorizons.org/ai/events/groups/uplift.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=uplift&selectedEvent=uplift.6000](https://www.stnewhorizons.org/events.html?namespace=uplift&selectedEvent=uplift.6000)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `uplift` (faction: generic, category: misc, 2 events)
- **Title:** uplift.6000.name.1 (as shown in the wiki's event list; text key `uplift.6000.name.1`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_animal_wildlife` ([image](https://www.stnewhorizons.org/pictures/animal_wildlife.webp))
- **Source file:** `uplifting_events.txt`

## Description (13 variants)

The event text has 13 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 13

Text key `uplift.6000.continental.desc` (this key has no text in the game's localisation files).

## Description variant 2 of 13

According to the \[Root.GetName\], one \[presapient_species.GetSpeciesClass\] species native to \[From.GetName\] has not only achieved a tentative mastery of the planet's vast oceans, but also the small plots of land that dot its surface.

\[Owner.GetScientistCapital\] \[Root.GetLeaderName\] proposes that we should monitor their development closely, and possibly help them along the path to full sapience.

## Description variant 3 of 13

Text key `uplift.6000.tropical.desc` (this key has no text in the game's localisation files).

## Description variant 4 of 13

Text key `uplift.6000.arid.desc` (this key has no text in the game's localisation files).

## Description variant 5 of 13

Text key `uplift.6000.desert.desc` (this key has no text in the game's localisation files).

## Description variant 6 of 13

Text key `uplift.6000.savannah.desc` (this key has no text in the game's localisation files).

## Description variant 7 of 13

Text key `uplift.6000.tundra.desc` (this key has no text in the game's localisation files).

## Description variant 8 of 13

Text key `uplift.6000.arctic.desc` (this key has no text in the game's localisation files).

## Description variant 9 of 13

Text key `uplift.6000.alpine.desc` (this key has no text in the game's localisation files).

## Description variant 10 of 13

Text key `uplift.6000.nuked.desc` (this key has no text in the game's localisation files).

## Description variant 11 of 13

Text key `uplift.6000.gaia.desc` (this key has no text in the game's localisation files).

## Description variant 12 of 13

Text key `uplift.6000.relic.desc` (this key has no text in the game's localisation files).

## Description variant 13 of 13

Text key `uplift.6000.fallback.desc` (this key has no text in the game's localisation files).

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Has no owner
  - **Any Owned Pop Group:**
    - Is not sapient

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"upl_ongoing_generic"*
  - Set country flag *"found_presapients"*
  - Trigger event [story.4](https://www.stnewhorizons.org/ai/events/story.4.md) after 30 days
- **The source:**
  - Set Carrier Flag: Upl Ongoing Planet
  - **Random Owned Pop Group:**
    - **Where:**
      - Is not sapient
    - **The species:**
      - Remember this as target *"presapient_species"*

## Options (2)

1. Yes, we have that knowledge.
2. Something to keep in mind for the future.

## Option 1 of 2: Yes, we have that knowledge.

Button text key: `uplift.6000.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Has researched **Uplift**

## Option 2 of 2: Something to keep in mind for the future.

Button text key: `uplift.6000.b`

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Has researched **Uplift**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_survey_planet`

## Triggers (1)

Events this event fires:

- [Contact Report: Pre-Sapient Beings](https://www.stnewhorizons.org/ai/events/story.4.md) (`story.4`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4045.md) (`anomaly.4045`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4045.md) (`anomaly.4045`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4046.md) (`anomaly.4046`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4049.md) (`anomaly.4049`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4051.md) (`anomaly.4051`)
- depth 1: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4052.md) (`anomaly.4052`)
- depth 2: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4047.md) (`anomaly.4047`)
- depth 2: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4048.md) (`anomaly.4048`)
- depth 2: [Contact Report: Pre-Sapient Beings](https://www.stnewhorizons.org/ai/events/story.4.md) (`story.4`)
- depth 2: [Echoes from the Deep](https://www.stnewhorizons.org/ai/events/anomaly.4050.md) (`anomaly.4050`)
- depth 3: [uplift.6000.name.1](https://www.stnewhorizons.org/ai/events/uplift.6000.md) (`uplift.6000`) <- **this event**

## Flags set by this event

`found_presapients`, `upl_ongoing_generic`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
