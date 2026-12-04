# Equal Standing Act

- **Type:** Event
- **ID:** `preftl.10000`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.10000](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.10000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Equal Standing Act (text key `resolution_pre_ftl_stances_equal_standing`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_galactic_senate` ([image](https://www.stnewhorizons.org/pictures/galactic_senate.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

The \[global_event_country.GetGalCommunityOrGalImperium\] has passed the Equal Standing Act resolution, forbidding empires from holding the Non-Interference or Aggressive Interference policies.

Our Empire is currently in breach of this resolution. Shall we change our policies to be in compliance?

## Options (3)

1. We shall comply.
2. We will retain our current policies.
3. We will not submit!

## Option 1 of 3: We shall comply.

Button text key: `FED_WE_MUST_COMPLY`

### Requires

The option can only be picked if:

- Has policy: *"interference_not_allowed"* OR Has policy: *"interference_aggressive"*
- **Any one of:**
  - **Can Set Policy:**
    - Policy: Interference
    - Option: Subtle Interference
  - **Can Set Policy:**
    - Policy: Interference
    - Option: Active Interference

### Effects

- Breach Fix Resolution Resolution Pre Ftl Stances Equal Standing: **yes**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

## Option 2 of 3: We will retain our current policies.

Button text key: `FED_WE_WILL_RETAIN`

**Tooltip:** *Our Empire will be in Breach of Galactic Law.* (key `FED_WE_WILL_BE_IN_BREACH`)

### Shows if

The option is only shown if:

- Is not Xenophobe
- Is not Materialist

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 6`
  - `min = 100`
  - `max = 500`
- **If the following is true:**
  - Has policy: *"interference_not_allowed"* OR Has policy: *"interference_aggressive"*
  - **Any one of:**
    - **Can Set Policy:**
      - Policy: Interference
      - Option: Subtle Interference
    - **Can Set Policy:**
      - Policy: Interference
      - Option: Active Interference
- **Then do:**
  - Set Policy Cooldown: Interference

## Option 3 of 3: We will not submit!

Button text key: `FED_WE_WILL_NOT_SUBMIT`

**Tooltip:** *Our Empire will be in Breach of Galactic Law.* (key `FED_WE_WILL_BE_IN_BREACH`)

### Shows if

The option is only shown if:

- Is Xenophobe OR Is Materialist

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 12`
  - `min = 150`
  - `max = 1000`
- **If the following is true:**
  - Has policy: *"interference_not_allowed"* OR Has policy: *"interference_aggressive"*
  - **Any one of:**
    - **Can Set Policy:**
      - Policy: Interference
      - Option: Subtle Interference
    - **Can Set Policy:**
      - Policy: Interference
      - Option: Active Interference
- **Then do:**
  - Set Policy Cooldown: Interference

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
