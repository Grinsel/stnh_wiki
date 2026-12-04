# \[FromFrom.GetPlagueName\] outbreak ends on \[FromFrom.Planet.GetName\]

- **Type:** Event
- **ID:** `STH_disease.1110`
- **Listed in:** [Events > STH_disease](https://www.stnewhorizons.org/ai/events/groups/sth-disease.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1110](https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1110)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_disease` (faction: generic, category: misc, 46 events)
- **Title:** \[FromFrom.GetPlagueName\] outbreak ends on \[FromFrom.Planet.GetName\] (text key `STH_disease.1110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_virus1` ([image](https://www.stnewhorizons.org/pictures/virus1.webp))
- **Source file:** `STH_disease_events.txt`

## Description

Without the support of a \[Root.GetName\] medical mission, the local authorities on \[plaguePop.Planet.GetName\] were left to their own resources to prevent the spread of the outbreak to another settlement. Whilst strict quarantine laws have succeeded in limiting the spread of the plague, they have also hampered efforts to treat those who were already infected, the majority of whom have now died.

The outbreak has officially been declared over.

## Options (1)

1. This is could have been avoided.

## Option 1 of 1: This is could have been avoided.

Button text key: `STH_disease.1110.a`

### Effects

- **The source's source:**
  - Kill Single Pop: **yes**
- **The source:**
  - Apply modifier **"Neglected"** for 5 years

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
