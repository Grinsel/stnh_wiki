# STH_klingon_mechanics.95

- **Type:** Event
- **ID:** `STH_klingon_mechanics.95`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.95](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.95)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Has Great House Factions: **yes**
- **Not:** Global flag *"no_klingon_houses"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set variable *"greatHousesMax"* = 0
- **Every System Within Border:**
  - **The root scope:**
    - Set variable *"greatHousesMax"* = 1
- **Divide Variable:**
  - Which: GreatHousesMax
  - `value = 3`
- Set variable *"greatHousesMax"* = 1
- **If the following is true:**
  - Country flag *"sth_klingon_ho_dgor"* is set
- **Then do:**
  - Set variable *"greatHousesMax"* = -1
- **If the following is true:**
  - Country flag *"sth_klingon_ho_gorkon"* is set
- **Then do:**
  - Set variable *"greatHousesMax"* = -1
- **If the following is true:**
  - Country flag *"sth_klingon_ho_kmpec"* is set
- **Then do:**
  - Set variable *"greatHousesMax"* = -1
- **If the following is true:**
  - Is House Martok: **yes**
- **Then do:**
  - Set variable *"greatHousesMax"* = -1
- **If the following is true:**
  - Country flag *"sth_klingon_ho_palkar"* is set
- **Then do:**
  - Set variable *"greatHousesMax"* = -1
- **If the following is true:**
  - Country flag *"sth_klingon_ho_tkuvma"* is set
- **Then do:**
  - Set variable *"greatHousesMax"* = -1
- **If the following is true:**
  - Country flag *"sth_klingon_ho_targesh"* is set
- **Then do:**
  - Set variable *"greatHousesMax"* = -1
- **If the following is true:**
  - Country flag *"sth_klingon_ho_ktohmaag"* is set
- **Then do:**
  - Set variable *"greatHousesMax"* = -1
- **If the following is true:**
  - Country flag *"sth_klingon_ho_noggra"* is set
- **Then do:**
  - Set variable *"greatHousesMax"* = -1
- **If the following is true:**
  - Country flag *"sth_klingon_ho_mowga"* is set
- **Then do:**
  - Set variable *"greatHousesMax"* = -1
- **If the following is true:**
  - Country flag *"sth_klingon_ho_vrag"* is set
- **Then do:**
  - Set variable *"greatHousesMax"* = -1

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
