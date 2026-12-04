# The Klingon Great Houses

- **Type:** Event
- **ID:** `STH_klingon_houses.17`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.17](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.17)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** The Klingon Great Houses (text key `STH_klingon_mechanics.1500.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_qoNos` ([image](https://www.stnewhorizons.org/pictures/qoNos.webp))
- **Source file:** `STH_klingon_houses.txt`

## Description

The Klingon Empire has always been led by powerful houses, but every so often a new house reaches the level of greatness and worthy of a position at the top of Klingon society. The \[great_house_target.GetName\] has battled their way to the top and are ready to make their mark within the Klingon Empire.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set
- Is independent
- **None of these:**
  - Country flag *"federation_integration_kdf_great_houses_integrate"* is set
  - Country flag *"federation_integration_kdf_great_houses_pirate"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_house_kruge"* is set
    - Country type is **Great House**
  - Remember this as target *"klingon_kruge"*
  - Remember this as target *"great_house_target"*
  - Set country flag *"new_created_great_house"* (30 days)
- **If the following is true:**
  - Target "klingon kruge" exists
- **Then do:**
  - Gain 100 intel on Target "klingon kruge"
- **Random System Within Border:**
  - **Where:**
    - **None of these:**
      - **Any System Planet:**
        - Is the capital world
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `add = 100`
      - **Any System Planet:**
        - Is a colony
  - Set star flag *"great_houseOwned"*
  - Set star flag *"great_houseOwner:@root"*
  - Remember this as target *"great_house_hq_new"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Set global flag *"gh_kruge_exists"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_house_kruge"* is set
  - Remove country flag *"new_great_house"*

### Flags set

`gh_kruge_exists`

## Flags set by this event

`gh_kruge_exists`, `great_houseOwned`, `great_houseOwner:@root`, `new_created_great_house`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
