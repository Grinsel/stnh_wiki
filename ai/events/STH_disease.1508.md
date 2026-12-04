# Monoclinic Paguphage outbreak on \[plaguePop.Planet.GetName\]

- **Type:** Event
- **ID:** `STH_disease.1508`
- **Listed in:** [Events > STH_disease](https://www.stnewhorizons.org/ai/events/groups/sth-disease.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1508](https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1508)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_disease` (faction: generic, category: misc, 46 events)
- **Title:** Monoclinic Paguphage outbreak on \[plaguePop.Planet.GetName\] (text key `STH_disease.1508.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `sth_GFX_evt_virus1` ([image](https://www.stnewhorizons.org/pictures/virus1.webp))
- **Source file:** `STH_disease_events.txt`

## Description

An outbreak of the Monoclinic Paguphage has been reported on \[plaguePop.Planet.GetName\] in the \[plaguePop.Planet.Solar_System.GetName\] system.

While the local quarantine has so far succeeded in containing the infection within a handful of settlements on the planet, it may soon spread if untreated.

Authorities on \[plaguePop.Planet.GetName\] have requested the dispatch of a medical team to the planet immediately.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remember this as target *"plaguePop"*
- **The source's source:**
  - Remember this as target *"plagueLocation"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_disease.1508.a`

### Effects

- **Enable special project:**
  - Name: Monoclinic Paguphage outbreak on \[plaguePop.Planet.GetName\]
  - Owner: Root.Owner
  - Location: Fromfrom

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
