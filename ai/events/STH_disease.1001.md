# \[FromFrom.GetName\]

- **Type:** Event
- **ID:** `STH_disease.1001`
- **Listed in:** [Events > STH_disease](https://www.stnewhorizons.org/ai/events/groups/sth-disease.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1001](https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1001)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_disease` (faction: generic, category: misc, 46 events)
- **Title:** \[FromFrom.GetName\] (text key `STH_disease.1001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `sth_GFX_evt_virus1` ([image](https://www.stnewhorizons.org/pictures/virus1.webp))
- **Source file:** `STH_disease_events.txt`

## Description

An outbreak of the \[From.GetPlagueName\] has been reported on \[Target.GetName\] in the \[Target.Solar_System.GetName\] system.

While the local quarantine has so far succeeded in containing the infection within a handful of settlements on the planet, it may soon spread if untreated.

Authorities on \[Target.GetName\] have requested the dispatch of a medical team to the planet immediately.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Target "plagueLocation" exists
- **Then do:**
  - **Target:**
    - Set Carrier Flag: PlagueLocation

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_disease.1001.a`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
