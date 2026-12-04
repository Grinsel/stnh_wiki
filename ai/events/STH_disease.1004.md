# Riots on \[Target.GetName\]

- **Type:** Event
- **ID:** `STH_disease.1004`
- **Listed in:** [Events > STH_disease](https://www.stnewhorizons.org/ai/events/groups/sth-disease.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1004](https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1004)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_disease` (faction: generic, category: misc, 46 events)
- **Title:** Riots on \[Target.GetName\] (text key `STH_disease.1004.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `sth_GFX_evt_virus1` ([image](https://www.stnewhorizons.org/pictures/virus1.webp))
- **Source file:** `STH_disease_events.txt`

## Description

The population on \[Target.GetName\] are no longer content to remain locked down, fueled by a combination of fear and anger at the situation many have taken to the streets to voice the frustrations.

## Trigger Conditions

The event can only fire if:

- Current Situation Approach: Implement a Lockdown OR Current Situation Approach: Cull diseased pops

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- +15 Add Situation Progress
- **Target:**
  - +10 Add Planet Devastation
  - Apply modifier **"Planetwide Riots"** for 600 days

## Options (1)

1. Urge the population to remain calrm.

## Option 1 of 1: Urge the population to remain calrm.

Button text key: `STH_disease.1004.a`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
