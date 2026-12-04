# Into the Typhon Expanse

- **Type:** Event
- **ID:** `STH_typhon_cluster.3`
- **Listed in:** [Events > STH_typhon_cluster](https://www.stnewhorizons.org/ai/events/groups/sth-typhon-cluster.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_typhon_cluster&selectedEvent=STH_typhon_cluster.3](https://www.stnewhorizons.org/events.html?namespace=STH_typhon_cluster&selectedEvent=STH_typhon_cluster.3)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_typhon_cluster` (faction: generic, category: misc, 7 events)
- **Title:** Into the Typhon Expanse (text key `STH_typhon_cluster.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `this`
- **Picture:** `sth_GFX_evt_lembatta_cluster2` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster2.webp))
- **Source file:** `STH_typhon_expanse_cluster_events.txt`

## Description

The crew of \[Root.GetName\] has completed its preparations. The survey will take five years, remain available for recall, and avoid any attempt to force a route through Typhon's unstable interior.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The star system:**
  - Remember this as target *"typhon_expanse_survey_system"*

## Options (1)

1. Begin the cautious survey.

## Option 1 of 1: Begin the cautious survey.

Button text key: `STH_typhon_cluster.3.a`

### Effects

- Set Event Locked: **yes**
- Set fleet flag *"typhon_expanse_survey_fleet"*
- **If the following is true:**
  - The leader exists
- **Then do:**
  - **The leader:**
    - Gain trait: **On an Expedition**
    - Set leader flag *"typhon_expanse_survey_leader"*
- **The owner:**
  - Set country flag *"typhon_expanse_survey_active"*
  - **Start Situation:**
    - Type: Survey the Typhon Expanse
    - **Target:** event_target:typhon_expanse_survey_system

### Flags set

`typhon_expanse_survey_active`, `typhon_expanse_survey_fleet`, `typhon_expanse_survey_leader`

## Flags set by this event

`typhon_expanse_survey_active`, `typhon_expanse_survey_fleet`, `typhon_expanse_survey_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
