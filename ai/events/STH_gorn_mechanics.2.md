# STH_gorn_mechanics.2

- **Type:** Event
- **ID:** `STH_gorn_mechanics.2`
- **Listed in:** [Events > STH_gorn_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-gorn-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gorn_mechanics&selectedEvent=STH_gorn_mechanics.2](https://www.stnewhorizons.org/events.html?namespace=STH_gorn_mechanics&selectedEvent=STH_gorn_mechanics.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gorn_mechanics` (faction: generic, category: misc, 4 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_gorn_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"gorn_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **FROM:**
    - Country flag *"united_earth"* is set
    - Country flag *"united_federation_of_planets"* is set
    - Country flag *"klingon_empire"* is set
    - Country flag *"tiburon_alliance"* is set
    - Country flag *"orion_free_states"* is set
    - Country flag *"vulcan_high_command"* is set
    - Country flag *"andorian_empire"* is set
    - Country flag *"pakled_big_clans"* is set
    - Country flag *"cardassian_union"* is set
    - Country flag *"rigellian_consortium"* is set
    - Country flag *"edo_unity"* is set
    - Country flag *"edosian_commission"* is set
    - Country flag *"acamarian_sovereignty"* is set
- **Then do:**
  - Apply opinion modifier *"opinion_prey_species"* towards The source

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_pre_communications_established`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
