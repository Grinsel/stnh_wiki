# Breach of Non-Interference Act

- **Type:** Event
- **ID:** `preftl.10161`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.10161](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.10161)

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

Our bombardment of the \[pre_ftl_country.GetAdj\] homeworld has been noted by the \[global_event_country.GetGalCommunityOrGalImperium\]. They have informed us that this is a clear violation of the Non-Interference Act.

The \[Root.GetName\] will be considered in Breach of Galactic Law for the next ten years. In addition, we have been issued with a hefty fine.

## Trigger Conditions

The event can only fire if:

- Country type is **Fail text**
- **Any Observed Pre Ftl Within Border:**
  - Is the same as Target "pre ftl country"
  - Country flag *"bombardard_by\_"* is set
  - *@root = true*
- Is Galactic Community Formed: **yes**
- Is a Galactic Community member
- Is Active Resolution: Non-Interference Act

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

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
