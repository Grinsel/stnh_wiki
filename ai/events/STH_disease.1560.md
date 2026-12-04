# Outbreak Continues

- **Type:** Event
- **ID:** `STH_disease.1560`
- **Listed in:** [Events > STH_disease](https://www.stnewhorizons.org/ai/events/groups/sth-disease.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1560](https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1560)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_disease` (faction: generic, category: misc, 46 events)
- **Title:** Outbreak Continues (text key `STH_disease.1560.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `sth_GFX_evt_medical_equipment` ([image](https://www.stnewhorizons.org/pictures/medical_equipment.webp))
- **Source file:** `STH_disease_events.txt`

## Description

The medical teams sent to tackle the recent outbreak have failed to make any substantial dent in the progression of the disease. \[Root.GetName\] medical have made the tough call to withdraw the support in order to concentrate all efforts on slowing the infection.

## Options (1)

1. Concerning News.

## Option 1 of 1: Concerning News.

Button text key: `STH_disease.1560.a`

### Effects

- **Random Situation:**
  - **Where:**
    - Is Situation Type: \[This.GetPlagueName\] Outbreak on \[Target.GetName\]
  - +25 Add Situation Progress
- **The owner:**
  - **For every owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: PlagueLocation
    - **The planet:**
      - Remove planet flag *"plagueLocation"*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
