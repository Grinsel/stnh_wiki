# Borg Cube detected in the Terix System

- **Type:** Event
- **ID:** `STH_admonition.50`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.50](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.50)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Borg Cube detected in the Terix System (text key `STH_admonition.50.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_borgTMPEra` ([image](https://www.stnewhorizons.org/pictures/borgTMPEra.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\]! We have detected a Borg Cube entering the Terix System via a transwarp conduit, the Cube is not responding to any hails nor has it attempted to contact our station within the system. Preliminary scans suggest that the vessel is heavily damaged, with its power grid severely damaged and life support failing. There is no obvious cause of the damage, we must send a fleet to intercept immediately.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"romulan_borg_artifact"* is set
- Country flag *"romulan_star_empire"* is set
- Global flag *"STH_canon_mode_on"* is set OR Country flag *"romulan_zhat_vash_active"* is set
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 225
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 80
- **For any owned planet where:**
  - **The planet:**
    - Has Carrier Flag: Planet Terix

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"romulan_borg_artifact"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_hero_leader.34](https://www.stnewhorizons.org/ai/events/STH_hero_leader.34.md) after 10 days
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Planet Terix
  - Remember this as target *"planet_terix"*
- **Create a new country:**
  - Name: Disconnected Borg
  - Type: Faction
  - Auto Delete: **no**
  - **Flag:**
    - **Icon:**
      - Category: Trek
      - File: Borg.Dds
    - **Background:**
      - Category: Backgrounds
      - File: 00 Solid.Dds
    - **Colors:**
      - green
      - green
      - null
      - null
- **The newly created country:**
  - Set country flag *"disconnected_borg_country"*
  - Set country flag *"jump_disabled_country"*
  - Establish Communications No Message: Root.Owner
  - Remember this globally as target *"disconnected_borg_country"*
  - **Create a new fleet:**
    - **Settings:**
      - Spawn Debris: **yes**
      - Is Boss: **no**
    - Name: Unknown Cube
    - **Effect:**
      - +0 Set Aggro Range
      - Set Fleet Stance: Aggressive
      - Set Aggro Range Measure From: Self
      - Transfer ownership to: PREV
      - **Create a new ship:**
        - Name: Unknown Cube
        - Design: Borg Cube
        - Graphical Culture: Borg 01
      - **Set Location:**
        - **Target:** event_target:planet_terix
        - +200 Distance
        - +100 Angle
      - Set Event Locked: **yes**
- **The newly created fleet:**
  - Set fleet flag *"romulan_borg_artifact_fleet"*
  - Remember this globally as target *"romulan_borg_artifact_ship"*
- **The newly created ship:**
  - Set ship flag *"romulan_borg_artifact_ship"*
  - +99 Reduce Hp Percent
  - Remember this globally as target *"romulan_borg_artifact_ship"*

## Options (1)

1. Prepare our defences.

## Option 1 of 1: Prepare our defences.

Button text key: `STH_admonition.50.a`

### Effects

- Trigger event [STH_admonition.51](https://www.stnewhorizons.org/ai/events/STH_admonition.51.md) after 2 days
- ***Behind the scenes:***
  - **Pick a random owned ship:**
    - **Where:**
      - Ship flag *"romulan_borg_artifact_ship"* is set
    - +99 Reduce Hp Percent
    - **The fleet:**
      - Set Event Locked: **yes**
  - **Create Ambient Object:**
    - Type: Sth Generic Debris
    - Location: Event Target:Romulan Borg Artifact Ship
  - **Last Created Ambient Object:**
    - Set Ambient Object Flag: Romulan Borg Artifact Debris Field
  - **Create Ambient Object:**
    - Type: Sth Generic Debris
    - Location: Event Target:Romulan Borg Artifact Ship
  - **Last Created Ambient Object:**
    - Set Ambient Object Flag: Romulan Borg Artifact Debris Field
  - **Create Ambient Object:**
    - Type: Sth Generic Debris
    - Location: Event Target:Romulan Borg Artifact Ship
  - **Last Created Ambient Object:**
    - Set Ambient Object Flag: Romulan Borg Artifact Debris Field
  - **Create Ambient Object:**
    - Type: Sth Generic Debris
    - Location: Event Target:Romulan Borg Artifact Ship
  - **Last Created Ambient Object:**
    - Set Ambient Object Flag: Romulan Borg Artifact Debris Field
  - **Create Ambient Object:**
    - Type: Sth Generic Debris
    - Location: Event Target:Romulan Borg Artifact Ship
  - **Last Created Ambient Object:**
    - Remember this globally as target *"romulan_borg_artifact_debris_field"*
    - Set Ambient Object Flag: Romulan Borg Artifact Debris Field Master

### Triggers events

- [Borg Cube found heavily damaged](https://www.stnewhorizons.org/ai/events/STH_admonition.51.md) (`STH_admonition.51`)

### Flags set

`romulan_borg_artifact_debris_field`, `romulan_borg_artifact_debris_field_master`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Triggers (2)

Events this event fires:

- [Borg Cube found heavily damaged](https://www.stnewhorizons.org/ai/events/STH_admonition.51.md) (`STH_admonition.51`) - from option 1
- [Synthetic expert recruited from the Daystrom Institute](https://www.stnewhorizons.org/ai/events/STH_hero_leader.34.md) (`STH_hero_leader.34`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`) <- **this event**
- depth 1: [Borg Cube found heavily damaged](https://www.stnewhorizons.org/ai/events/STH_admonition.51.md) (`STH_admonition.51`)
- depth 1: [Synthetic expert recruited from the Daystrom Institute](https://www.stnewhorizons.org/ai/events/STH_hero_leader.34.md) (`STH_hero_leader.34`)
- depth 2: [We now control the Borg Artifact](https://www.stnewhorizons.org/ai/events/STH_admonition.52.md) (`STH_admonition.52`)
- depth 3: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_admonition.53.md) (`STH_admonition.53`)
- depth 3: [Borg Cube claimed by Romulus](https://www.stnewhorizons.org/ai/events/STH_admonition.54.md) (`STH_admonition.54`)
- depth 3: [Borg Artifact destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.55.md) (`STH_admonition.55`)
- depth 4: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.101.md) (`STH_agency.101`)
- depth 5: [`STH_agency.110`](https://www.stnewhorizons.org/ai/events/STH_agency.110.md)
- depth 6: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.112.md) (`STH_agency.112`)
- depth 7: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.111.md) (`STH_agency.111`)
- depth 7: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.114.md) (`STH_agency.114`)
- depth 7: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.115.md) (`STH_agency.115`)
- depth 7: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.116.md) (`STH_agency.116`)
- depth 8: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.107.md) (`STH_agency.107`)
- depth 3: [Ferengi Pirates destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.63.md) (`STH_admonition.63`)
- depth 4: [`STH_admonition.62`](https://www.stnewhorizons.org/ai/events/STH_admonition.62.md)
- depth 4: [Ferengi Pirates destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.64.md) (`STH_admonition.64`)
- depth 7: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.104.md) (`STH_agency.104`)
- depth 8: [`STH_agency.105`](https://www.stnewhorizons.org/ai/events/STH_agency.105.md)

## Flags set by this event

`disconnected_borg_country`, `jump_disabled_country`, `romulan_borg_artifact`, `romulan_borg_artifact_debris_field`, `romulan_borg_artifact_debris_field_master`, `romulan_borg_artifact_fleet`, `romulan_borg_artifact_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
