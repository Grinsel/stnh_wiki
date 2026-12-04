# Tantalising Readings

- **Type:** Event
- **ID:** `STH_relics_flavour.2106`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2106](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2106)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Tantalising Readings (text key `STH_relics_flavour.2106.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_tantalusDevice` ([image](https://www.stnewhorizons.org/pictures/tantalusDevice.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

After picking through the wreckage of the \[From.GetName\] fleet, sensors have detected an intact section of technology with energy readings off the charts.

Should we pick it up?

## Trigger Conditions

The event can only fire if:

- **FROM:**
  - Country flag *"first_federation"* is set
- Country flag *"terran_empire"* is set
- **Not:** Has Relic: Tantalus Device

## Options (2)

1. A worthy trophy.
2. It is a trap. Destroy it.

## Option 1 of 2: A worthy trophy.

Button text key: `STH_relics_flavour.2106.a`

### Effects

- **The owner:**
  - Add Relic: Tantalus Device

## Option 2 of 2: It is a trap. Destroy it.

Button text key: `STH_relics_flavour.2106.b`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_space_battle_won`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
