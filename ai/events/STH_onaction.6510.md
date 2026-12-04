# STH_onaction.6510

- **Type:** Event
- **ID:** `STH_onaction.6510`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.6510](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.6510)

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

- Is a normal country
- Is not an Assimilator
- Is Infester: **no**
- **None of these:**
  - Country flag *"envoy_modifier_in_place"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Is Envoys Improve: **yes**
- **Then do:**
  - Set country flag *"envoy_modifier_in_place"* (360 days)
  - Apply modifier **"Envoy Improving Relations"** for 364 days
- **If the following is true:**
  - Is Envoys Harm: **yes**
- **Then do:**
  - Set country flag *"envoy_modifier_in_place"* (360 days)
  - Apply modifier **"Envoy Harming Relations"** for 364 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Flags set by this event

`envoy_modifier_in_place`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
