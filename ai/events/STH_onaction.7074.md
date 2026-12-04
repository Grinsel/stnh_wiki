# STH_onaction.7074

- **Type:** Event
- **ID:** `STH_onaction.7074`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7074](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7074)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_onaction` (faction: generic, category: misc, 65 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_onaction_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"stnh_romulan_build_access_bootstrapped"* is set
- Romulan Graphical Culture: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"stnh_can_build_romulan_hulls"*
- Set country flag *"sth_has_unique_ship_techs"*
- Set country flag *"stnh_romulan_build_access_bootstrapped"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_monthly_pulse_country`

## Flags set by this event

`sth_has_unique_ship_techs`, `stnh_can_build_romulan_hulls`, `stnh_romulan_build_access_bootstrapped`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
