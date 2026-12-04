# STH_klingon_houses.453

- **Type:** Event
- **ID:** `STH_klingon_houses.453`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.453](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.453)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_houses.txt`

## Trigger Conditions

The event can only fire if:

- Is Great House Country: **yes**
- The overlord exists
- **The overlord:**
  - Country flag *"klingon_empire"* is set
- Is at war
- **Not:** Country flag *"great_house_honourable_loss_cooldown"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"great_house_honourable_loss_cooldown"* (90 days)
- Remember this as target *"great_house_war_contributor"*
- **The overlord:**
  - Remember this as target *"klingon_empire"*
- Set variable *"houseWarContribution"* = 2
- **Random Agreement:**
  - **Where:**
    - **The owner:**
      - Is the same as Target "klingon empire"
    - **Target:**
      - Is the same as Target "great house war contributor"
  - +2 Add Loyalty
- Apply opinion modifier *"opinion_small_house_honour"* towards Target "klingon empire"

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_victim`

## Flags set by this event

`great_house_honourable_loss_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
