# STH_kobali_mechanics.10

- **Type:** Event
- **ID:** `STH_kobali_mechanics.10`
- **Listed in:** [Events > STH_kobali_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-kobali-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_kobali_mechanics&selectedEvent=STH_kobali_mechanics.10](https://www.stnewhorizons.org/events.html?namespace=STH_kobali_mechanics&selectedEvent=STH_kobali_mechanics.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_kobali_mechanics` (faction: generic, category: misc, 2 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_kobali_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- **FROM:**
  - Country flag *"kobali_republic"* is set
- Does not have a drone authority

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"kobali_temp_contact"*
- **If the following is true:**
  - **None of these:**
    - Country flag *"kobali_republic"* is set
    - Has authority type **Cybernetic Hive Mind**
    - Has authority type **Machine Intelligence**
    - Country flag *"the_borg_collective"* is set
- **Then do:**
  - **FROM:**
    - Apply opinion modifier *"triggered_kobali_nature"* towards Target "kobali temp contact"

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_post_communications_established`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
