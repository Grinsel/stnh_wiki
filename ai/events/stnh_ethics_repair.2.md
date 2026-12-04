# stnh_ethics_repair.2

- **Type:** Event
- **ID:** `stnh_ethics_repair.2`
- **Listed in:** [Events > stnh_ethics_repair](https://www.stnewhorizons.org/ai/events/groups/stnh-ethics-repair.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=stnh_ethics_repair&selectedEvent=stnh_ethics_repair.2](https://www.stnewhorizons.org/events.html?namespace=stnh_ethics_repair&selectedEvent=stnh_ethics_repair.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `stnh_ethics_repair` (faction: generic, category: misc, 2 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_ethics_repair_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set OR Country flag *"united_federation_of_planets_tng"* is set
- **Not:** Country flag *"stnh_ethics_repair_ufp_done"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Clear Ethos: **yes**
- Country Add Ethic: Pacifist
- Country Add Ethic: Xenophile
- Country Add Ethic: Egalitarian
- Set country flag *"stnh_ethics_repair_ufp_done"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_monthly_pulse_country`

## Flags set by this event

`stnh_ethics_repair_ufp_done`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
