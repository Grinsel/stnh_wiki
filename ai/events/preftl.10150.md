# Breach of Non-Interference Act

- **Type:** Event
- **ID:** `preftl.10150`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.10150](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.10150)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Breach of Non-Interference Act (text key `preftl.10150.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_civil_action` ([image](https://www.stnewhorizons.org/pictures/civil_action.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

Officials from the \[global_event_country.GetGalCommunityOrGalImperium\] have received word of our interference in the natural development of the \[pre_ftl_country.GetName\]. They have informed us that this is a clear violation of the Non-Interference Act, regardless of our intentions.

The \[Root.GetName\] will be considered in Breach of Galactic Law for the next ten years. In addition, we have been issued with a hefty fine.

## Trigger Conditions

The event can only fire if:

- Country type is **Fail text**
- **Any one of:**
  - **Any Observed Pre Ftl Within Border:**
    - **Any one of:**
      - Is Under Open Technological Enlightenment: Root
      - Is Under Societal Enlightenment: Root
      - Has Pre Ftl Trade: Root
      - **The root scope:**
        - Is Improving Relations With: Prev
      - **The root scope:**
        - Is Harming Relations With: Prev
  - **Any Pre Ftl Within Border:**
    - Country flag *"violation_of_non_interference"* is set
    - *@root = true*
- Is Galactic Community Formed: **yes**
- Is a Galactic Community member
- Is Active Resolution: Non-Interference Act
- **Not:** Country flag *"resolution_breached_pre_ftl_stances_non_interference"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Pre Ftl Within Border:**
  - **Where:**
    - **Any one of:**
      - Country flag *"violation_of_non_interference"* is set
      - *@root = true*
      - **All of:**
        - **The capital planet:**
          - Has Observation Outpost: **yes**
        - **Any one of:**
          - Is Under Open Technological Enlightenment: Root
          - Is Under Societal Enlightenment: Root
          - Has Pre Ftl Trade: Root
          - **The root scope:**
            - Is Improving Relations With: Prev
          - **The root scope:**
            - Is Harming Relations With: Prev
  - Remember this as target *"pre_ftl_country"*
  - Remove country flag *"violation_of_non_interference"*
  - *@root = true*
- Set country flag *"resolution_breached_pre_ftl_stances_non_interference"* (3600 days)

## Options (1)

1. Curses!

## Option 1 of 1: Curses!

Button text key: `CURSES`

### Effects

- Colossal Fixed Energy Cost: **yes**

## Flags set by this event

`resolution_breached_pre_ftl_stances_non_interference`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
