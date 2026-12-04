# Borg Artifact destroyed

- **Type:** Event
- **ID:** `STH_admonition.58`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.58](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.58)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** none in the event data; the wiki's event list names it after the localisation key `STH_admonition.58.name`
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_admonition_events.txt`

## Trigger Conditions

The event can only fire if:

- Target "disconnected borg country" exists
- The source exists
- **This scope:**
  - Country flag *"romulan_star_empire"* is set
- **The source:**
  - Country flag *"disconnected_borg_country"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"borg_artifact_destroyed_combat"*
- Set global flag *"borg_artifact_built"*
- **If the following is true:**
  - The source's source exists
  - **Not:** Target "BorgartifactDebris" exists
- **Then do:**
  - **Create Ambient Object:**
    - Type: Alien Probe Debris
    - Location: Fromfromfrom
  - **Create Ambient Object:**
    - Type: Alien Probe Debris
    - Location: Fromfromfrom
  - **Create Ambient Object:**
    - Type: Alien Probe Debris
    - Location: Fromfromfrom
  - **Create Ambient Object:**
    - Type: Alien Probe Debris
    - Location: Fromfromfrom
  - **Create Ambient Object:**
    - Type: Alien Probe Debris
    - Location: Fromfromfrom
  - **Create Ambient Object:**
    - Type: Alien Probe Debris
    - Location: Fromfromfrom
  - **Create Ambient Object:**
    - Type: Alien Probe Debris
    - Location: Fromfromfrom
  - **Create Ambient Object:**
    - Type: Alien Probe Debris
    - Location: Fromfromfrom
  - **Create Ambient Object:**
    - Type: Alien Probe Debris
    - Location: Fromfromfrom
  - **Last Created Ambient Object:**
    - Set Ambient Object Flag: BorgartifactDebris
    - Remember this globally as target *"BorgartifactDebris"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - **The owner:**
    - Trigger event [STH_admonition.59](https://www.stnewhorizons.org/ai/events/STH_admonition.59.md) after 3 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (1)

Events this event fires:

- [Borg Artifact destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.59.md) (`STH_admonition.59`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Borg Artifact destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.58.md) (`STH_admonition.58`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Borg Artifact destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.58.md) (`STH_admonition.58`) <- **this event**
- depth 1: [Borg Artifact destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.59.md) (`STH_admonition.59`)

## Flags set by this event

`borg_artifact_built`, `borg_artifact_destroyed_combat`, `BorgartifactDebris`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
