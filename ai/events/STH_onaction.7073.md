# STH_onaction.7073

- **Type:** Event
- **ID:** `STH_onaction.7073`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7073](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7073)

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

- **Not:** Country flag *"stnh_starfleet_build_access_bootstrapped"* is set
- Starfleet Graphical Culture: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"stnh_can_build_starfleet_hulls"*
- **If the following is true:**
  - Is Tng Era: **no**
- **Then do:**
  - Set country flag *"stnh_fed_legacy_build_access"*
- Set country flag *"stnh_starfleet_build_access_bootstrapped"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_monthly_pulse_country`

## Flags set by this event

`stnh_can_build_starfleet_hulls`, `stnh_fed_legacy_build_access`, `stnh_starfleet_build_access_bootstrapped`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
