# STH_admonition.1000

- **Type:** Event
- **ID:** `STH_admonition.1000`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.1000](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.1000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Location scope:** `from`
- **Source file:** `STH_admonition_events.txt`

## Trigger Conditions

The event can only fire if:

- Has Edict: Edict Zhat Vash
- Country flag *"romulan_star_empire"* is set
- Country flag *"romulan_zhat_vash_active"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Apply modifier **"The Zhat Vash"** for 3600 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
