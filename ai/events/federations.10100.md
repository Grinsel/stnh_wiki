# Advanced Xenostudies

- **Type:** Event
- **ID:** `federations.10100`
- **Listed in:** [Events > federations](https://www.stnewhorizons.org/ai/events/groups/federations.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=federations&selectedEvent=federations.10100](https://www.stnewhorizons.org/events.html?namespace=federations&selectedEvent=federations.10100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `federations` (faction: federation, category: misc, 10 events)
- **Title:** Advanced Xenostudies (text key `resolution_galacticstudies_advanced_xenostudies`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_galactic_senate` ([image](https://www.stnewhorizons.org/pictures/galactic_senate.webp))
- **Source file:** `federations_events_1.txt`

## Description

The \[global_event_country.GetGalCommunityOrGalImperium\] has passed the Advanced Xenostudies resolution, forbidding empires from outlawing AI or holding non-interference policies relating to \[GetPreFTLLowerPlural\].

Our Empire is currently in breach of this resolution. Shall we change our policies to be in compliance?

## Options (5)

1. We shall comply.
2. We shall comply.
3. We shall comply.
4. We will retain our current policies.
5. We will not submit!

## Option 1 of 5: We shall comply.

Button text key: `FED_WE_MUST_COMPLY`

**Tooltip:** *Our Empire will change our Artificial Intelligence policy to Servitude.* (key `federations.10100.change_ai`)

### Shows if

The option is only shown if:

- Can Set Ai Policy: AND Has policy: *"ai_outlawed"*
- Has Met Primitives: AND Has policy: *"interference_not_allowed"*

### Effects

- **Set Policy:**
  - Policy: Artificial Intelligence Policy
  - Option: Servitude
  - Cooldown: **yes**
- **Set Policy:**
  - Policy: Interference
  - Option: Active Interference
  - Cooldown: **yes**

## Option 2 of 5: We shall comply.

Button text key: `FED_WE_MUST_COMPLY`

**Tooltip:** *Our Empire will change our Artificial Intelligence policy to Servitude.* (key `federations.10100.change_ai`)

### Shows if

The option is only shown if:

- Can Set Ai Policy: AND Has policy: *"ai_outlawed"*
- **Any one of:**
  - Has Met Primitives: **no**
  - **Not:** Has policy: *"interference_not_allowed"*

### Effects

- **Set Policy:**
  - Policy: Artificial Intelligence Policy
  - Option: Servitude
  - Cooldown: **yes**

## Option 3 of 5: We shall comply.

Button text key: `FED_WE_MUST_COMPLY`

**Tooltip:** *Our Empire will change our Pre-FTL Interference policy to Active Interference.* (key `federations.10100.change_interference`)

### Shows if

The option is only shown if:

- Has Met Primitives: AND Has policy: *"interference_not_allowed"*
- **Any one of:**
  - Can Set Ai Policy: **no**
  - **Not:** Has policy: *"ai_outlawed"*

### Effects

- **Set Policy:**
  - Policy: Interference
  - Option: Active Interference
  - Cooldown: **yes**

## Option 4 of 5: We will retain our current policies.

Button text key: `FED_WE_WILL_RETAIN`

**Tooltip:** *Our Empire will be in Breach of Galactic Law.* (key `FED_WE_WILL_BE_IN_BREACH`)

### Shows if

The option is only shown if:

- **None of these:**
  - Has **Xenophobe** ethic
  - Has **Fanatic Xenophobe** ethic
  - Has **Spiritualist** ethic
  - Has **Fanatic Spiritualist** ethic

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 6`
  - `min = 100`
  - `max = 500`

## Option 5 of 5: We will not submit!

Button text key: `FED_WE_WILL_NOT_SUBMIT`

**Tooltip:** *Our Empire will be in Breach of Galactic Law.* (key `FED_WE_WILL_BE_IN_BREACH`)

### Shows if

The option is only shown if:

- Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic OR Has **Spiritualist** ethic OR Has **Fanatic Spiritualist** ethic

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 12`
  - `min = 150`
  - `max = 1000`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
