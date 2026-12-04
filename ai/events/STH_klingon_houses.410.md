# STH_klingon_houses.410

- **Type:** Event
- **ID:** `STH_klingon_houses.410`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.410](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.410)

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

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Target "klingon house mogh" exists
  - Target "klingon house duras" exists
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Is House Mogh: **yes**
    - **If the following is true:**
      - **None of the following:**
        - **Has Opinion Modifier:**
          - Who: Event Target:Klingon House Duras
          - Modifier: Historical Rivals
    - **Then do:**
      - Apply opinion modifier *"opinion_great_house_rivals_1"* towards Target "klingon house duras"
  - **Pick a random country:**
    - **Where:**
      - Is House Duras: **yes**
    - **If the following is true:**
      - **None of the following:**
        - **Has Opinion Modifier:**
          - Who: Event Target:Klingon House Mogh
          - Modifier: Historical Rivals
    - **Then do:**
      - Apply opinion modifier *"opinion_great_house_rivals_1"* towards Target "klingon house mogh"
- **If the following is true:**
  - Target "klingon house mokai" exists
  - Target "klingon house kor" exists
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Is House Mokai: **yes**
    - **If the following is true:**
      - **None of the following:**
        - **Has Opinion Modifier:**
          - Who: Event Target:Klingon House Kor
          - Modifier: Historical Rivals
    - **Then do:**
      - Apply opinion modifier *"opinion_great_house_rivals_2"* towards Target "klingon house kor"
  - **Pick a random country:**
    - **Where:**
      - Is House Kor: **yes**
    - **If the following is true:**
      - **None of the following:**
        - **Has Opinion Modifier:**
          - Who: Event Target:Klingon House Mokai
          - Modifier: Historical Rivals
    - **Then do:**
      - Apply opinion modifier *"opinion_great_house_rivals_2"* towards Target "klingon house mokai"

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
