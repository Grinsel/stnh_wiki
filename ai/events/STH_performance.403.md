# STH_performance.403

- **Type:** Event
- **ID:** `STH_performance.403`
- **Listed in:** [Events > STH_performance](https://www.stnewhorizons.org/ai/events/groups/sth-performance.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_performance&selectedEvent=STH_performance.403](https://www.stnewhorizons.org/events.html?namespace=STH_performance&selectedEvent=STH_performance.403)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_performance` (faction: generic, category: misc, 25 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_performance.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_perf_upkeep_fix_cooldown"* is set
- **For any owned planet where:**
  - Is a colony
- **Any Owned Pop Group:**
  - **None of these:**
    - Has Pop Group Flag: Pop Group Upkeep Food
    - Has Pop Group Flag: Pop Group Upkeep Minerals
    - Has Pop Group Flag: Pop Group Upkeep Energy
    - Has Pop Group Flag: Pop Group Upkeep Kwhite
    - Has Pop Group Flag: Pop Group Upkeep Fluidic
    - Has Pop Group Flag: Pop Group Upkeep Changeling

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_perf_upkeep_fix_cooldown"* (180 days)
- **Every Owned Pop Group:**
  - **Where:**
    - **None of these:**
      - Has Pop Group Flag: Pop Group Upkeep Food
      - Has Pop Group Flag: Pop Group Upkeep Minerals
      - Has Pop Group Flag: Pop Group Upkeep Energy
      - Has Pop Group Flag: Pop Group Upkeep Kwhite
      - Has Pop Group Flag: Pop Group Upkeep Fluidic
      - Has Pop Group Flag: Pop Group Upkeep Changeling
  - Remove Pop Group Flag: Pop Group Upkeep Food
  - Remove Pop Group Flag: Pop Group Upkeep Minerals
  - Remove Pop Group Flag: Pop Group Upkeep Energy
  - Remove Pop Group Flag: Pop Group Upkeep Kwhite
  - Remove Pop Group Flag: Pop Group Upkeep Fluidic
  - Remove Pop Group Flag: Pop Group Upkeep Changeling
  - **If the following is true:**
    - **The species:**
      - Is Archetype: CHANGELING
  - **Then do:**
    - Set Pop Group Flag: Pop Group Upkeep Changeling
  - **Otherwise, if:**
    - **The species:**
      - Is Archetype: FLUIDIC
  - **Then do:**
    - Set Pop Group Flag: Pop Group Upkeep Fluidic
  - **Otherwise, if:**
    - **The species:**
      - Is Archetype: JEMHADAR
    - Has trait **Ketracel-White Addiction**
  - **Then do:**
    - Set Pop Group Flag: Pop Group Upkeep Kwhite
  - **Otherwise, if:**
    - **Any one of:**
      - **The species:**
        - Is Archetype: Machine
      - **The species:**
        - Is Archetype: Mechanical
      - **The species:**
        - Is Archetype: Hologram
      - **The species:**
        - Is Archetype: Android
      - **The species:**
        - Has trait **Assimilated**
  - **Then do:**
    - Set Pop Group Flag: Pop Group Upkeep Energy
  - **Otherwise, if:**
    - **The species:**
      - Is Archetype: LITHOID OR Is Archetype: CRYSTALLINE OR Is Archetype: SILICOID
    - **Not:** Has trait **Assimilated**
  - **Then do:**
    - Set Pop Group Flag: Pop Group Upkeep Minerals
  - **Otherwise:**
    - Set Pop Group Flag: Pop Group Upkeep Food

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_monthly_pulse_country`

## Flags set by this event

`sth_perf_upkeep_fix_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
