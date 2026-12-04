# Remove Established Contact

- **Type:** Event
- **ID:** `STH_fix.144`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.144](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.144)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fix` (faction: generic, category: misc, 241 events)
- **Title:** Remove Established Contact (text key `STH_fix.144.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_mainMod1` ([image](https://www.stnewhorizons.org/pictures/mainMod1.webp))
- **Source file:** `STH_fixes.txt`

## Description

Remove established contact with this country.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Relation:**
  - **Where:**
    - Country type is **Fail text**
    - Has Established Contact: Root
  - Remember this as target *"country_remove_1"*
- **Random Relation:**
  - **Where:**
    - Country type is **Fail text**
    - Has Established Contact: Root
    - **Not:** Is the same as Target "country remove 1"
  - Remember this as target *"country_remove_2"*
- **Random Relation:**
  - **Where:**
    - Country type is **Fail text**
    - Has Established Contact: Root
    - **None of these:**
      - Is the same as Target "country remove 1"
      - Is the same as Target "country remove 2"
  - Remember this as target *"country_remove_3"*
- **Random Relation:**
  - **Where:**
    - Country type is **Fail text**
    - Has Established Contact: Root
    - **None of these:**
      - Is the same as Target "country remove 1"
      - Is the same as Target "country remove 2"
      - Is the same as Target "country remove 3"
  - Remember this as target *"country_remove_4"*

## Options (6)

1. \[country_remove_1.GetName\].
2. \[country_remove_2.GetName\].
3. \[country_remove_3.GetName\].
4. \[country_remove_4.GetName\].
5. Revise list.
6. Close.

## Option 1 of 6: \[country_remove_1.GetName\].

Button text key: `STH_fix.144.a`

### Shows if

The option is only shown if:

- Target "country remove 1" exists

### Effects

- Remove Communications: Event Target:Country Remove 1
- **Target "country remove 1":**
  - Remove Communications: Root

## Option 2 of 6: \[country_remove_2.GetName\].

Button text key: `STH_fix.144.b`

### Shows if

The option is only shown if:

- Target "country remove 2" exists

### Effects

- Remove Communications: Event Target:Country Remove 2
- **Target "country remove 2":**
  - Remove Communications: Root

## Option 3 of 6: \[country_remove_3.GetName\].

Button text key: `STH_fix.144.c`

### Shows if

The option is only shown if:

- Target "country remove 3" exists

### Effects

- Remove Communications: Event Target:Country Remove 3
- **Target "country remove 3":**
  - Remove Communications: Root

## Option 4 of 6: \[country_remove_4.GetName\].

Button text key: `STH_fix.144.d`

### Shows if

The option is only shown if:

- Target "country remove 4" exists

### Effects

- Remove Communications: Event Target:Country Remove 4
- **Target "country remove 4":**
  - Remove Communications: Root

## Option 5 of 6: Revise list.

Button text key: `STH_borg_story.200.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_fix.144](https://www.stnewhorizons.org/ai/events/STH_fix.144.md)

### Triggers events

- [Remove Established Contact](https://www.stnewhorizons.org/ai/events/STH_fix.144.md) (`STH_fix.144`)

## Option 6 of 6: Close.

Button text key: `STH_abronath.211.f`

## Triggered By (1)

Events that fire this event:

- [Remove Established Contact](https://www.stnewhorizons.org/ai/events/STH_fix.144.md) (`STH_fix.144`) - via option 5 "Revise list."

## Triggers (1)

Events this event fires:

- [Remove Established Contact](https://www.stnewhorizons.org/ai/events/STH_fix.144.md) (`STH_fix.144`) - from option 5

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
