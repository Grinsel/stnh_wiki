# Ferengi Pirates Sighted near Borg Cube

- **Type:** Event
- **ID:** `STH_admonition.60`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.60](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.60)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Ferengi Pirates Sighted near Borg Cube (text key `STH_admonition.60.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_ferengi_ship` ([image](https://www.stnewhorizons.org/pictures/ferengi_ship.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

Our sensors in the Terix System have detected a fleet of Ferengi pirates on their way to the Borg wreckage, it appears they are commanded by known scoundrel DaiMon Nunk and have the audacity to claim salvage rights! Destroy them and show them the error of attempting to steal from us.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set
- **Not:** Country flag *"romulan_borg_artifact_claimed"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"romulan_borg_artifact_ferengi"*
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Planet Terix
  - Remember this as target *"planet_terix"*
- **Create a new country:**
  - Name: Nunk'S Ferengi Marauders
  - Type: Pirate
  - Species: Event Target:FergeniSpecies
  - Name List: Ferengi
  - Auto Delete: **no**
  - **Flag:**
    - **Icon:**
      - Category: Trek
      - File: Ferengi.Dds
    - **Background:**
      - Category: Backgrounds
      - File: 00 Solid.Dds
    - **Colors:**
      - yellow
      - green
      - null
      - null
- **The newly created country:**
  - Establish Communications No Message: Root.Owner
  - Remember this globally as target *"nunks_marauders_country"*
  - Set country flag *"nunks_marauders_country"*
  - **Create a new fleet:**
    - **Settings:**
      - Spawn Debris: **no**
      - Is Boss: **yes**
    - Name: DaiMon Nunk'S Marauders
    - **Effect:**
      - +0 Set Aggro Range
      - Set Fleet Stance: Aggressive
      - Set Aggro Range Measure From: Self
      - Transfer ownership to: PREV
      - **Create a new ship:**
        - Name: Tullux
        - Design: Galor-Class Special Mission
        - Graphical Culture: Ferengi 01
      - **Create a new ship:**
        - Name:
        - Design: Skorr Command Ship
        - Graphical Culture: Ferengi 01
      - **Create a new ship:**
        - Name:
        - Design: Skorr Command Ship
        - Graphical Culture: Ferengi 01
      - **Create a new ship:**
        - Name:
        - Design: Skorr Command Ship
        - Graphical Culture: Ferengi 01
      - **Create a new ship:**
        - Name:
        - Design: Ferengi Privateer Corvette
        - Graphical Culture: Ferengi 01
      - **Set Location:**
        - **Target:** event_target:planet_terix
        - +200 Distance
        - +100 Angle
      - **Queue Actions:**
        - Move To: Event Target:Planet Terix
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:FerengiSpecies
    - Name: Nunk
    - Skill:
- **The newly created leader:**
  - Remember this as target *"nunk_leader"*
- **The newly created fleet:**
  - Set fleet flag *"nunks_pirate_fleet"*
  - Remember this as target *"nunks_pirate_fleet"*
  - Assign leader: Target "nunk leader"

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Trigger event [STH_admonition.61](https://www.stnewhorizons.org/ai/events/STH_admonition.61.md) after 1 days

### Triggers events

- [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_admonition.61.md) (`STH_admonition.61`)

## Triggers (1)

Events this event fires:

- [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_admonition.61.md) (`STH_admonition.61`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Ferengi Pirates Sighted near Borg Cube](https://www.stnewhorizons.org/ai/events/STH_admonition.60.md) (`STH_admonition.60`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Ferengi Pirates Sighted near Borg Cube](https://www.stnewhorizons.org/ai/events/STH_admonition.60.md) (`STH_admonition.60`) <- **this event**
- depth 1: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_admonition.61.md) (`STH_admonition.61`)

## Flags set by this event

`nunks_marauders_country`, `nunks_pirate_fleet`, `romulan_borg_artifact_ferengi`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
