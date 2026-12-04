# Significant Breakthrough!

- **Type:** Event
- **ID:** `STH_disease.1561`
- **Listed in:** [Events > STH_disease](https://www.stnewhorizons.org/ai/events/groups/sth-disease.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1561](https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1561)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_disease` (faction: generic, category: misc, 46 events)
- **Title:** Significant Breakthrough! (text key `STH_disease.1561.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `sth_GFX_evt_medical_equipment` ([image](https://www.stnewhorizons.org/pictures/medical_equipment.webp))
- **Source file:** `STH_disease_events.txt`

## Description

The medical teams sent to tackle the recent outbreak have provided the local frontline teams with sufficient help and equipment to manage to push back the spread of the infection and relieve pressure on the front line teams allowing for progress to be made in fighting the outbreak.

## Options (1)

1. Encouraging News.

## Option 1 of 1: Encouraging News.

Button text key: `STH_disease.1561.a`

### Effects

- **Random Situation:**
  - **Where:**
    - Is Situation Type: \[This.GetPlagueName\] Outbreak on \[Target.GetName\]
  - -30 Add Situation Progress
  - **Set Timed Situation Flag:**
    - Flag: Situation Disease Doctor 1
    - `days = 60`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
