# Mysterious Visions

- **Type:** Event
- **ID:** `STH_site_bajoran_orbs.1`
- **Listed in:** [Events > STH_site_iconia_probe](https://www.stnewhorizons.org/ai/events/groups/sth-site-iconia-probe.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=STH_site_bajoran_orbs.1](https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=STH_site_bajoran_orbs.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_site_iconia_probe` (faction: generic, category: misc, 52 events)
- **Title:** Mysterious Visions (text key `STH_site_bajoran_orbs.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `from`
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_generic_dig_sites.txt`

## Description

My recent dreams have been plagued by images from my past, members of my family and other strange visions throughout my history, some potentially even from my future. They all seem to point me towards a mysterious desert on the planet \[sth_site_orb_of_emissary.GetName\], I feel compelled to travel and investigate this calling.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `add = 500`
      - Has trait **Emissary of the Prophets**
    - **Modifier:**
      - `add = 10`
      - **The species:**
        - Species class is **Humanoid**
  - Remember this as target *"bajoran_orb_leader"*
- **Random Galaxy Planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Mysterious Orb
  - Remember this as target *"sth_site_orb_of_emissary"*

## Options (1)

1. Take a crew to \[sth_site_orb_of_emissary.GetName\].

## Option 1 of 1: Take a crew to \[sth_site_orb_of_emissary.GetName\].

Button text key: `STH_site_bajoran_orbs.1.a`

### Effects

- **Target "bajoran orb leader":**
  - +50 Add Experience

## Triggered By (1)

Events that fire this event:

- [`STH_site_bajoran_orbs.0`](https://www.stnewhorizons.org/ai/events/STH_site_bajoran_orbs.0.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_site_bajoran_orbs.0`](https://www.stnewhorizons.org/ai/events/STH_site_bajoran_orbs.0.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_site_bajoran_orbs.0`](https://www.stnewhorizons.org/ai/events/STH_site_bajoran_orbs.0.md)
- depth 1: [Mysterious Visions](https://www.stnewhorizons.org/ai/events/STH_site_bajoran_orbs.1.md) (`STH_site_bajoran_orbs.1`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
