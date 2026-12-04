# Theta radiation subsides

- **Type:** Event
- **ID:** `STH_malon_flavour.3`
- **Listed in:** [Events > STH_malon_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-malon-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_malon_flavour&selectedEvent=STH_malon_flavour.3](https://www.stnewhorizons.org/events.html?namespace=STH_malon_flavour&selectedEvent=STH_malon_flavour.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_malon_flavour` (faction: generic, category: misc, 17 events)
- **Title:** Theta radiation subsides (text key `STH_malon_flavour.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_malonFreigher1` ([image](https://www.stnewhorizons.org/pictures/malon1.webp))
- **Source file:** `STH_malon_flavour_events.txt`

## Description

Failure to take action and tackle our build up in antimatter waste resulted in harmful levels of radiation around the planet \[waste_planet.GetName\]. This caused our citizens to suffer for a number of years, but now thankfully the levels of radiation have reduced back to safe levels. Should we fail to take action again these conditions could return.

## Trigger Conditions

The event can only fire if:

- Country flag *"malon_sanctity"* is set
- Country flag *"malon_wastwaste_neglected"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Malon Prime
  - Remove planet flag *"waste_build_up"*
  - Remove modifier **"Toxic Waste build up"**
  - Remember this as target *"waste_planet"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Remove country flag *"waste_neglected"*

## Triggered By (1)

Events that fire this event:

- [Waste Management](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.2.md) (`STH_malon_flavour.2`) - via option 2 "Let the waste build up."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_malon_flavour.1`](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.1.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_malon_flavour.1`](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.1.md)
- depth 1: [Waste Management](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.2.md) (`STH_malon_flavour.2`)
- depth 2: [Waste ready for collection](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.11.md) (`STH_malon_flavour.11`)
- depth 2: [Theta radiation subsides](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.3.md) (`STH_malon_flavour.3`) <- **this event**
- depth 2: [Theta Radiation ready to be dumped](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.4.md) (`STH_malon_flavour.4`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
