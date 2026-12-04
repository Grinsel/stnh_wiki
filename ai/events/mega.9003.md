# Strategic Coordination Center: Hull

- **Type:** Event
- **ID:** `mega.9003`
- **Listed in:** [Events > mega](https://www.stnewhorizons.org/ai/events/groups/mega.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=mega&selectedEvent=mega.9003](https://www.stnewhorizons.org/events.html?namespace=mega&selectedEvent=mega.9003)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `mega` (faction: generic, category: misc, 18 events)
- **Title:** Strategic Coordination Center: Hull (text key `mega.9003.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_strategic_coordination_center` ([image](https://www.stnewhorizons.org/pictures/strategic_coordination_center.webp))
- **Source file:** `mega_megastructure_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

The armored hull of the Strategic Coordination Center is complete. Now housing the absolute cream of our military command, it is virtually impregnable. Secure and concentrated they are able to devote their every waking hour to planning how best to capture the maximum number of slaves.

**Condition** (this text is used if):

- Is Slaver: **yes**

## Description variant 2 of 4

The armored hull of the Strategic Coordination Center is complete. Now housing the absolute cream of our military command, it is virtually impregnable. Secure and concentrated they are able to devote their every waking hour to planning how best to conquer the galaxy.

**Condition** (this text is used if):

- Is Militarist OR Is homicidal

## Description variant 3 of 4

The armored hull of the Strategic Coordination Center is complete. Now housing the absolute cream of our military command, it is virtually impregnable. Secure and concentrated they are able to devote their every waking hour to planning how best to defend our empire.

**Condition** (this text is used if):

- **None of these:**
  - Is Slaver: **yes**
  - Is homicidal
  - Is Militarist

## Description variant 4 of 4

The armored hull of the Strategic Coordination Center is complete. Now housing the absolute cream of our military command, it is virtually impregnable. Secure and concentrated they are able to devote their every waking hour to planning how best to defend our empire.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- ***Behind the scenes:***
  - Set country flag *"built_SCC"*

### Flags set

`built_SCC`

## Flags set by this event

`built_SCC`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
