# Demobilization Initiative

- **Type:** Event
- **ID:** `federations.10330`
- **Listed in:** [Events > federations](https://www.stnewhorizons.org/ai/events/groups/federations.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=federations&selectedEvent=federations.10330](https://www.stnewhorizons.org/events.html?namespace=federations&selectedEvent=federations.10330)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `federations` (faction: federation, category: misc, 10 events)
- **Title:** Demobilization Initiative (text key `resolution_rulesofwar_demobilization_initiative`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_galactic_senate` ([image](https://www.stnewhorizons.org/pictures/galactic_senate.webp))
- **Source file:** `federations_events_1.txt`

## Description

The \[global_event_country.GetGalCommunityOrGalImperium\] has passed the Demobilization Initiative resolution, banning the Militarized Economy policy.

Our Empire is currently in breach of this resolution. Shall we change our policies to be in compliance?

## Options (3)

1. We shall comply.
2. We will retain our current policies.
3. We will not submit!

## Option 1 of 3: We shall comply.

Button text key: `FED_WE_MUST_COMPLY`

**Tooltip:** *Our Empire will change our Import Policy policy to Mixed Economy.* (key `federations.10330.comply`)

### Effects

- ***Behind the scenes:***
  - **Set Policy:**
    - Policy: Economic Policy
    - Option: Mixed Economy
    - Cooldown: **yes**

## Option 2 of 3: We will retain our current policies.

Button text key: `FED_WE_WILL_RETAIN`

**Tooltip:** *Our Empire will be in Breach of Galactic Law.* (key `FED_WE_WILL_BE_IN_BREACH`)

### Shows if

The option is only shown if:

- **None of these:**
  - Has **Xenophobe** ethic
  - Has **Fanatic Xenophobe** ethic
  - Has **Militarist** ethic
  - Has **Fanatic Militarist** ethic

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 6`
  - `min = 100`
  - `max = 500`

## Option 3 of 3: We will not submit!

Button text key: `FED_WE_WILL_NOT_SUBMIT`

**Tooltip:** *Our Empire will be in Breach of Galactic Law.* (key `FED_WE_WILL_BE_IN_BREACH`)

### Shows if

The option is only shown if:

- Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic OR Has **Militarist** ethic OR Has **Fanatic Militarist** ethic

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 12`
  - `min = 150`
  - `max = 1000`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
