# New Atlantis

- **Type:** Event
- **ID:** `STH_federation_flavour.750`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.750](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.750)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** New Atlantis (text key `STH_federation_flavour.750.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationEarth` ([image](https://www.stnewhorizons.org/pictures/federationEarth.webp))
- **Source file:** `STH_federation_flavour_events.txt`

## Description

The Atlantis Project, the creation of a new artificial sub-continent out of the Mid-Atlantic Ridge, has long been a dream of Director \[atlantis_manager.GetName\]. The viability of the project has been rejected in the past, as one of the challenges was to accelerate the build-up on the underside of the mantle without increasing the stress on the tectonic plates.

With Director \[atlantis_manager.GetName\] in charge of the research team, a new technique has been developed to use powerful harmonic resonators to relieve tectonic pressure on the plates without causing massive seismic events. According to \[atlantis_manager.GetHerHis\] projections, the process would take a number of years, but would increase the amount of usable landmass on Earth substantially.

## Trigger Conditions

The event can only fire if:

- Is Any Starfleet Empire: **yes**
- Last Increased Tech: New Atlantis Project

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Sol Earth
  - Add deposit: **Atlantic Ridge**
- **Create Saved Leader:**
  - Key: Atlantis Manager
  - Creator: Root.Owner
  - Name:
  - Species: Root.Owner Species
  - Class: Official
  - Skill:
  - +50 Set Age
  - **Effect:**
    - Remember this globally as target *"atlantis_manager"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_federation_flavour.750.a`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
