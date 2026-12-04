# STH_borg.9011

- **Type:** Event
- **ID:** `STH_borg.9011`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.9011](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.9011)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_borg_mechanics_events.txt`

## Trigger Conditions

The event can only fire if:

- Galaxy Size: Lore Milky Way Galaxy Approx 3K+ Lore Star Systems 95+ Empires Star Charts Lore-Rich Static Galaxy The New Horizons Star Charts Map: The entire 4 Quadrants as shown in the official ST Star Charts inside one epic map. OR Galaxy Size: Lore Milky Way Galaxy (mirror) Approx 3K+ Lore Star Systems 95+ Empires Mirror Universe Scenario A unique, scripted scenario: Experience the Mirror Universe alternative dimension, as played on a mirrored version of the 3K lore map. Your selected empire will automatically be converted into its mirror counterpart. Dev Note: Unlike the other Mirror Maps, this map does not reverse the star's coordinates.
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 220
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 80
- Target "borgCollective" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_borg.9011 - Borg Hidden Gateways spawned"*
- **If the following is true:**
  - **For any country where:**
    - Country flag *"the_borg_collective"* is set
    - Is AI-controlled
- **Then do:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Azure Borg
    - **The star system:**
      - **Create Starbase:**
        - Size: Outpost
        - Owner: Event Target:BorgCollective
      - **Spawn Megastructure:**
        - Name: Transwarp Conduit
        - Type: Transwarp Conduit
        - +0 Orbit Distance
        - Owner: Event Target:BorgCollective
        - Graphical Culture: Event Target:BorgCollective
        - Coords From: Star
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Zarian Borg
    - **The star system:**
      - **Spawn Megastructure:**
        - Name: Transwarp Conduit
        - Type: Transwarp Conduit
        - +0 Orbit Distance
        - Owner: Event Target:BorgCollective
        - Graphical Culture: Event Target:BorgCollective
        - Coords From: Star

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_decade_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
