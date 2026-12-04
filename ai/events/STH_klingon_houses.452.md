# STH_klingon_houses.452

- **Type:** Event
- **ID:** `STH_klingon_houses.452`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.452](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.452)

## Properties

- **Event type:** Planet (`planet_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_houses.txt`

## Trigger Conditions

The event can only fire if:

- The source's source exists
- **The source's source:**
  - **Any one of:**
    - Country flag *"klingon_empire"* is set
    - **All of:**
      - Is Great House Country: **yes**
      - The overlord exists
      - **The overlord:**
        - Country flag *"klingon_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - **If the following is true:**
    - Country flag *"klingon_empire"* is set
  - **Then do:**
    - Remember this as target *"klingon_empire"*
    - **Every Subject:**
      - **Where:**
        - Is Loyal Great House Country: **yes**
      - Set variable *"houseWarContribution"* = 1
      - **Random Agreement:**
        - **Where:**
          - **The owner:**
            - Is the same as Target "klingon empire"
        - +1 Add Loyalty
  - **If the following is true:**
    - Is Great House Country: **yes**
    - The overlord exists
    - **The overlord:**
      - Country flag *"klingon_empire"* is set
  - **Then do:**
    - Remember this as target *"great_house_war_contributor"*
    - **The overlord:**
      - Remember this as target *"klingon_empire"*
    - Set variable *"houseWarContribution"* = 5
    - **Random Agreement:**
      - **Where:**
        - **The owner:**
          - Is the same as Target "klingon empire"
        - **Target:**
          - Is the same as Target "great house war contributor"
      - +5 Add Loyalty
    - Apply opinion modifier *"opinion_med_house_honour"* towards Target "klingon empire"

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_planet_occupied`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
