# STH_klingon_houses.450

- **Type:** Event
- **ID:** `STH_klingon_houses.450`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.450](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.450)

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

- Country flag *"klingon_empire"* is set
- **Not:** Country flag *"tr_great_houses_5_cooldown"* is set
- Has Active Tradition: Glory to you and your House OR Has adopted tradition **Glory to you and your House**
- Is at war

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"klingon_empire"*
- Set country flag *"tr_great_houses_5_cooldown"* (30 days)
- **Every Subject:**
  - **Where:**
    - Is Loyal Great House Country: **yes**
  - Set variable *"houseWarContribution"* = 1
  - Apply opinion modifier *"opinion_victory_for_the_empire_ship"* towards Target "klingon empire"
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as Target "klingon empire"
    - +2 Add Loyalty

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Flags set by this event

`tr_great_houses_5_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
