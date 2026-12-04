# STH_technology.2012

- **Type:** Event
- **ID:** `STH_technology.2012`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.2012](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.2012)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_technology_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set OR Country flag *"romulan_republic"* is set OR Country flag *"garidian_republic"* is set OR Country flag *"romulan_free_state"* is set
- **None of the following:**
  - Country flag *"decision_tech_strike_craft_1"* is set
  - Country flag *"decision_tech_engineering_industry_1258"* is set
  - Country flag *"decision_tech_engineering_industry_1259"* is set
  - Country flag *"decision_tech_engineering_industry_1260"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Has researched **Transorbital Fighter Craft**
  - **Not:** Country flag *"decision_tech_strike_craft_1"* is set
- **Then do:**
  - Sth Safe Give Tech Engineering Industry 1302: **yes**
  - Set country flag *"decision_tech_strike_craft_1"*
- **If the following is true:**
  - Has researched **Miniaturised Warp Core**
  - **Not:** Country flag *"decision_tech_engineering_industry_1258"* is set
- **Then do:**
  - **Give Technology:**
    - Tech: Gladius Space Superiority Fighter
    - Message: **no**
  - Set country flag *"decision_tech_engineering_industry_1258"*
- **If the following is true:**
  - Has researched **Deep-Space Ready Fighter Craft**
  - **Not:** Country flag *"decision_tech_engineering_industry_1259"* is set
- **Then do:**
  - **Give Technology:**
    - Tech: Jem'Hadar Heavy Patrol Boat
    - Message: **no**
  - Set country flag *"decision_tech_engineering_industry_1259"*
- **If the following is true:**
  - Has researched **Dedicated Fighter Wing**
  - **Not:** Country flag *"decision_tech_engineering_industry_1260"* is set
- **Then do:**
  - **Give Technology:**
    - Tech: Delta Flyer Prototype
    - Message: **no**
  - Set country flag *"decision_tech_engineering_industry_1260"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_three_month_tech_check`

## Flags set by this event

`decision_tech_engineering_industry_1258`, `decision_tech_engineering_industry_1259`, `decision_tech_engineering_industry_1260`, `decision_tech_strike_craft_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
