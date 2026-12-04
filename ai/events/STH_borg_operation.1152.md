# Silent Colony

- **Type:** Event
- **ID:** `STH_borg_operation.1152`
- **Listed in:** [Events > STH_borg_operation](https://www.stnewhorizons.org/ai/events/groups/sth-borg-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_operation&selectedEvent=STH_borg_operation.1152](https://www.stnewhorizons.org/events.html?namespace=STH_borg_operation&selectedEvent=STH_borg_operation.1152)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_operation` (faction: borg, category: misc, 13 events)
- **Title:** Silent Colony (text key `STH_borg.1052.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgPlanet1` ([image](https://www.stnewhorizons.org/pictures/borgPlanet1.webp))
- **Source file:** `STH_borg_operation_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Long range scans indicate that the colony on \[From.GetName\] has been destroyed.

**Condition** (this text is used if):

- **Not all of these:**
  - Country flag *"discovered_borg_harvest_operation"* is set
  - **Has Intel Level:**
    - Who: Fromfrom
    - Category: Military
    - Level: more than 1

## Description variant 2 of 2

Long range scans indicate that the colony on \[From.GetName\] has been destroyed by the \[FromFrom.GetSpeciesName\].

**Condition** (this text is used if):

- **Any one of:**
  - Country flag *"discovered_borg_harvest_operation"* is set
  - **Has Intel Level:**
    - Who: Fromfrom
    - Category: Military
    - Level: more than 1

## Trigger Conditions

The event can only fire if:

- FROM exists
- FROMFROM exists

## Options (3)

1. This is a disaster!
2. \[FromFrom.GetSpeciesName\] aggression will not be tolerated!
3. We must investigate this disaster!

## Option 1 of 3: This is a disaster!

Button text key: `STH_borg.1052.a`

### Shows if

The option is only shown if:

- **Any one of:**
  - Country flag *"discovered_borg_harvest_operation"* is set
  - **Has Intel Level:**
    - Who: Fromfrom
    - Category: Military
    - Level: more than 1

### Effects

- **If the following is true:**
  - **Not:** Is at war with FROMFROM
- **Then do:**
  - Gain Influence -50, Unity -5000

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 25`

## Option 2 of 3: \[FromFrom.GetSpeciesName\] aggression will not be tolerated!

Button text key: `STH_borg.1052.b`

### Shows if

The option is only shown if:

- **Any one of:**
  - Country flag *"discovered_borg_harvest_operation"* is set
  - **Has Intel Level:**
    - Who: Fromfrom
    - Category: Military
    - Level: more than 1

### Effects

- **Add Casus Belli:**
  - Type: Cb Borg Assimilation Defence
  - Who: FROMFROM
  - `days = 360`
- **Declare War:**
  - **Target:** FROMFROM
  - Name: Colony Harvest Retaliation
  - Attacker War Goal: Wg Borg Assimilation Defence

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 75`

## Option 3 of 3: We must investigate this disaster!

Button text key: `STH_borg.1052.c`

### Shows if

The option is only shown if:

- **Not all of these:**
  - Country flag *"discovered_borg_harvest_operation"* is set
  - **Has Intel Level:**
    - Who: Fromfrom
    - Category: Military
    - Level: more than 1

### Effects

- **Enable special project:**
  - Name: Investigate Silent Colony
  - Owner: Root
  - Location: From

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
