# \[FromFrom.GetPlagueName\] outbreak spreads on \[FromFrom.Planet.GetName\]

- **Type:** Event
- **ID:** `STH_disease.1120`
- **Listed in:** [Events > STH_disease](https://www.stnewhorizons.org/ai/events/groups/sth-disease.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1120](https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1120)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_disease` (faction: generic, category: misc, 46 events)
- **Title:** \[FromFrom.GetPlagueName\] outbreak spreads on \[FromFrom.Planet.GetName\] (text key `STH_disease.1120.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_virus1` ([image](https://www.stnewhorizons.org/pictures/virus1.webp))
- **Source file:** `STH_disease_events.txt`

## Description

Without the support of a \[Root.GetName\] medical mission, the local authorities on \[plaguePop.Planet.GetName\] were unable to prevent the spread of the outbreak to another settlement.

## Options (1)

1. This is could have been avoided.

## Option 1 of 1: This is could have been avoided.

Button text key: `STH_disease.1120.a`

### Effects

- **The source:**
  - Apply modifier **"Neglected"** for 5 years
- **The source's source:**
  - Widen Plagues: **yes**
  - Kill Single Pop: **yes**
- **Enable special project:**
  - Name: \[diseasePop.GetPlagueName\] epidemic on \[diseasePop.Planet.GetName\]
  - Owner: Root
  - Location: Root.From

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
