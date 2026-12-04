# Fenris Rangers to the rescue

- **Type:** Event
- **ID:** `STH_synthetics.46`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.46](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.46)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** Fenris Rangers to the rescue (text key `STH_synthetics.46.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_freecloudBattle` ([image](https://www.stnewhorizons.org/pictures/freecloudBattle.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description

Sir! We are picking up new contacts entering the system! The Fenris Rangers have arrived to offer support and help defend the Coppelius Council, lead by \[synthetics_fenris_exile.GetName\].

## Trigger Conditions

The event can only fire if:

- Country flag *"synthetic_revolution_country"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"fenris_leader_seven"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:HumanSpecies
    - Name: Seven Of Nine
    - Gender: Female
    - +35 Set Age
    - +3 Skill
    - Custom Description: As a young girl Annika Hanson was captured and assimilated by the Borg, following her liberation she has become a strong-willed and brilliant individual.
    - **Traits:**
      - Trait: Ex-Borg
    - **Effect:**
      - Set leader flag *"sevenofnine"*
      - Change Leader Portrait: CharSevenofNine 03
      - Change Background Job: Ex Borg
  - **The newly created leader:**
    - Remember this as target *"synthetics_fenris_exile"*
- **If the following is true:**
  - Country flag *"fenris_leader_hugh"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:HumanSpecies
    - Name: Hugh
    - Gender: Male
    - +40 Set Age
    - +3 Skill
    - **Traits:**
      - Trait: Ex-Borg
    - **Effect:**
      - Set leader flag *"hughBorg"*
      - Change Leader Portrait: HughBorg
  - **The newly created leader:**
    - Remember this as target *"synthetics_fenris_exile"*
- Spawn Hero Ship Fenris Ranger: **yes**
- **The newly created fleet:**
  - Set fleet flag *"freecloudBattle_fenris"*
  - Set Location: Event Target:Coppelius Planet
- Spawn Hero Ship Fenris Ranger: **yes**
- **The newly created fleet:**
  - Set fleet flag *"freecloudBattle_fenris"*
  - Set Location: Event Target:Coppelius Planet
- Spawn Hero Ship Fenris Ranger: **yes**
- **The newly created fleet:**
  - Set fleet flag *"freecloudBattle_fenris"*
  - Set Location: Event Target:Coppelius Planet
- Spawn Hero Ship Fenris Ranger: **yes**
- **The newly created fleet:**
  - Set fleet flag *"freecloudBattle_fenris"*
  - Set Location: Event Target:Coppelius Planet
- Spawn Hero Ship Fenris Ranger: **yes**
- **The newly created fleet:**
  - Set fleet flag *"freecloudBattle_fenris"*
  - Set Location: Event Target:Coppelius Planet
- Spawn Hero Ship Fenris Ranger: **yes**
- **The newly created fleet:**
  - Set fleet flag *"freecloudBattle_fenris"*
  - Set Location: Event Target:Coppelius Planet
- Spawn Hero Ship Fenris Ranger: **yes**
- **The newly created fleet:**
  - Set fleet flag *"freecloudBattle_fenris"*
  - Set Location: Event Target:Coppelius Planet
- Spawn Hero Ship Fenris Ranger: **yes**
- **The newly created fleet:**
  - Set fleet flag *"freecloudBattle_fenris"*
  - Set Location: Event Target:Coppelius Planet
- Spawn Hero Ship Fenris Ranger: **yes**
- **The newly created fleet:**
  - Set fleet flag *"freecloudBattle_fenris"*
  - Set Location: Event Target:Coppelius Planet
- Spawn Hero Ship Fenris Ranger: **yes**
- **The newly created fleet:**
  - Set fleet flag *"freecloudBattle_fenris"*
  - Set Location: Event Target:Coppelius Planet
- Spawn Hero Ship Fenris Ranger: **yes**
- **The newly created fleet:**
  - Set fleet flag *"freecloudBattle_fenris"*
  - Set Location: Event Target:Coppelius Planet
- Spawn Hero Ship Fenris Ranger: **yes**
- **The newly created fleet:**
  - Set fleet flag *"freecloudBattle_fenris"*
  - Set Location: Event Target:Coppelius Planet
- Spawn Hero Ship Fenris Ranger: **yes**
- **The newly created fleet:**
  - Assign leader: Target "synthetics fenris exile"
  - Set fleet flag *"freecloudBattle_fenris"*
  - Set Location: Event Target:Coppelius Planet

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_synthetics.46.a`

## Triggered By (2)

Events that fire this event:

- [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.39.md) (`STH_synthetics.39`) - via option 5 "We will not turn away from you.", option 6 "Once the Zhat Vash are handled, we will return to address those threats."
- [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.40.md) (`STH_synthetics.40`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`); this event is at depth 13.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`)
- depth 1: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) (`STH_admonition.136`)
- depth 2: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.122.md) (`STH_admonition.122`)
- depth 3: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.124.md) (`STH_admonition.124`)
- depth 4: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.125.md) (`STH_admonition.125`)
- depth 5: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.126.md) (`STH_admonition.126`)
- depth 6: [`STH_synthetics.1`](https://www.stnewhorizons.org/ai/events/STH_synthetics.1.md)
- depth 7: [A mysterious contact](https://www.stnewhorizons.org/ai/events/STH_synthetics.3.md) (`STH_synthetics.3`)
- depth 8: [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.34.md) (`STH_synthetics.34`)
- depth 9: [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.35.md) (`STH_synthetics.35`)
- depth 10: [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.36.md) (`STH_synthetics.36`)
- depth 11: [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.37.md) (`STH_synthetics.37`)
- depth 12: [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.40.md) (`STH_synthetics.40`)
- depth 13: [Fenris Rangers to the rescue](https://www.stnewhorizons.org/ai/events/STH_synthetics.46.md) (`STH_synthetics.46`) <- **this event**

## Flags set by this event

`freecloudBattle_fenris`, `hughBorg`, `sevenofnine`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
