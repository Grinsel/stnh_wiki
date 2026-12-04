# Breach of Non-Interference Act

- **Type:** Event
- **ID:** `preftl.10155`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.10155](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.10155)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Breach of Non-Interference Act (text key `preftl.10155.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_civil_action` ([image](https://www.stnewhorizons.org/pictures/civil_action.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

We have submitted a full report to officials at the \[global_event_country.GetGalCommunityOrGalImperium\], following our violation of the Non-Interference Act in the \[pre_ftl_country.GetName\]. Hopefully this confessional act of disclosure will endear us to prosecutors, who may in turn consider our case more leniently.

## Trigger Conditions

The event can only fire if:

- Is Galactic Community Formed: **yes**
- Is a Galactic Community member
- Is Active Resolution: Non-Interference Act
- **Not:** Country flag *"resolution_breached_pre_ftl_stances_non_interference"* is set
- Target "pre ftl country" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "pre ftl country":**
  - Remove country flag *"violation_of_non_interference_self_report_target"*
- Set country flag *"resolution_breached_pre_ftl_stances_non_interference"* (1800 days)

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `UNDERSTOOD`

### Effects

- Massive Fixed Energy Cost: **yes**

## Flags set by this event

`resolution_breached_pre_ftl_stances_non_interference`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
