# Pandemic Threat Resolved

- **Type:** Event
- **ID:** `STH_disease.1563`
- **Listed in:** [Events > STH_disease](https://www.stnewhorizons.org/ai/events/groups/sth-disease.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1563](https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1563)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_disease` (faction: generic, category: misc, 46 events)
- **Title:** Pandemic Threat Resolved (text key `STH_disease.1563.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `sth_GFX_evt_medical_equipment` ([image](https://www.stnewhorizons.org/pictures/medical_equipment.webp))
- **Source file:** `STH_disease_events.txt`

## Description

Thanks to the concentrated efforts of the disaster relief team the threat of the pandemic has been reduced and the population have begun to believe that we have a handle on the current situation once again.

## Options (1)

1. Pandemic Over.

## Option 1 of 1: Pandemic Over.

Button text key: `STH_disease.1563.a`

### Effects

- **Random Situation:**
  - **Where:**
    - Is Situation Type: \[This.GetPlagueName\] Outbreak on \[Target.GetName\]
  - -25 Add Situation Progress
  - Remove Situation Flag: Disease Pandemic
  - Set Situation Approach: Fund additional support for hospitals
- Remove modifier **"Pandemic"**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
