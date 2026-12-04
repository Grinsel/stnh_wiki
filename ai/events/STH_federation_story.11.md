# Augmented Realities

- **Type:** Event
- **ID:** `STH_federation_story.11`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.11](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Augmented Realities (text key `STH_federation_story.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:augment_research_target_2`
- **Picture:** `sth_GFX_evt_Augments2` ([image](https://www.stnewhorizons.org/pictures/augments2.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The enemy fleet which attacked the research station orbiting \[augment_research_target_2.GetName\] has been destroyed.

Attempts to recover survivors have provided a number of potential candidates in the wreckage, which must now be investigated...

## Trigger Conditions

The event can only fire if:

- The source exists
- **The source:**
  - Country flag *"AugmentsCountry2"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Augment Research Target 1
  - Remember this as target *"augment_research_target_1"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Augment Research Target 2
  - Remember this as target *"augment_research_target_2"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_federation_story.11.a`

## After Effects

Executed after the player has picked an option (whichever it is):

- **Enable special project:**
  - Name: Cold Stations
  - Location: Event Target:Augment Research Target 2
  - Owner: Root
- ***Behind the scenes:***
  - **The source:**
    - Destroy country: yes
  - Set global flag *"augmentVirusPossible"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Flags set by this event

`augmentVirusPossible`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
