# Broken Pieces

- **Type:** Event
- **ID:** `STH_synthetics.35`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.35](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.35)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** Broken Pieces (text key `STH_synthetics.35.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_coppeliusPlanet2` ([image](https://www.stnewhorizons.org/pictures/coppeliusPlanet2.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description

Following an unconventional and dangerous transit, Captain and the crew finally arrive at Soji's home world, Coppelius. However, with Romulan warbirds on their tail, their arrival brings only greater danger as the crew discovers more than expected about the planet's inhabitants.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- End event chain: *"picard_1_chain"*
- **Create a new leader:**
  - Class: Random Ruler
  - Species: Event Target:HumanSpecies
  - Name: Altan Inigo Soong
  - Gender: Male
  - +3 Skill
  - +50 Set Age
  - **Traits:**
    - Trait: Doctor
    - Trait: Expertise: Synthetics
  - **Effect:**
    - Recruitable: **no**
    - Recruitable: **yes**
    - Change Leader Portrait: AI Soong 2
    - Set leader flag *"admonition_scientist"*
    - Hero Recruit Message: **yes**
- **The newly created leader:**
  - Remember this globally as target *"dr_ai_soong"*
  - Exile leader as: dr_ai_soong
- **Pick a random system:**
  - **Where:**
    - Star flag *"android_homeworld"* is set
  - **Every System Planet:**
    - **Set Surveyed:**
      - Surveyed: **yes**
      - Surveyor: ROOT
- **Create a new country:**
  - Name: Coppelius Council Of Androids
  - Type: Primitive
  - Ignore Initial Colony Error: **yes**
  - Origin: Galactic Explorers
  - Authority: Oligarchic
  - Name List: Organic Android
  - **Ethos:**
    - Ethic: Fanatic Pacifist
  - **Civics:**
    - Civic: Technological Revolution
    - Civic: Efficient Bureaucracy
  - Species: Event Target:Organic Android
  - **Flag:**
    - **Icon:**
      - Category: Trek
      - File: Hebitian.Dds
    - **Background:**
      - Category: Backgrounds
      - File: 00 Solid.Dds
    - **Colors:**
      - customcolor1912
      - customcolor1912
      - null
      - null
  - Ship Prefix: CCF
  - **Effect:**
    - Set Graphical Culture: Generic 01
    - Set country flag *"coppelius_council"*
    - Set country flag *"sth_event_country"*
    - Set country flag *"warpcapable_age"*
    - Set country flag *"alpha_beta_empire"*
    - Set Pre Ftl Age: Warp-capable Age
    - Remember this globally as target *"coppelius_council"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"coppelius_council"* is set
  - Remember this globally as target *"coppelius_council"*
  - Assign leader: Target "dr ai soong"
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Coppelius Planet
  - Remember this as target *"coppelius_planet"*
  - Transfer ownership to: Target "coppelius council"

## Options (2)

1. Contact command for backup.
2. Maintain radio silence.

## Option 1 of 2: Contact command for backup.

Button text key: `STH_synthetics.35.a`

### Effects

- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"the_la_sirena"* is set
  - Set Location: Event Target:Coppelius Planet
- Trigger event [STH_synthetics.36](https://www.stnewhorizons.org/ai/events/STH_synthetics.36.md) after 1 days
- Set country flag *"la_sirena_crew_backup"*
- Set country flag *"la_sirena_outcome_backup"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Triggers events

- [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.36.md) (`STH_synthetics.36`)

### Flags set

`la_sirena_crew_backup`, `la_sirena_outcome_backup`

## Option 2 of 2: Maintain radio silence.

Button text key: `STH_synthetics.35.b`

### Effects

- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"the_la_sirena"* is set
  - Set Location: Event Target:Coppelius Planet
- Trigger event [STH_synthetics.36](https://www.stnewhorizons.org/ai/events/STH_synthetics.36.md) after 1 days
- Set country flag *"la_sirena_crew_no_backup"*
- Set country flag *"la_sirena_outcome_no_backup"*

### Triggers events

- [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.36.md) (`STH_synthetics.36`)

### Flags set

`la_sirena_crew_no_backup`, `la_sirena_outcome_no_backup`

## Triggered By (1)

Events that fire this event:

- [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.34.md) (`STH_synthetics.34`) - via option 1 "Stay on course."

## Triggers (1)

Events this event fires:

- [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.36.md) (`STH_synthetics.36`) - from option 1, option 2

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`); this event is at depth 9.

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
- depth 9: [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.35.md) (`STH_synthetics.35`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `picard_1_chain`

- **Title:** none in the data
- **Counters:** `crew_recruited` (goal 5)
- **Picture:** `sth_GFX_evt_LaSirena`
- **Source file:** `STH_picard_1_event_chains.txt`
- **Other events referring to it (8):** [A mysterious contact](https://www.stnewhorizons.org/ai/events/STH_synthetics.3.md) (`STH_synthetics.3`), [Dahj Asha Recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.6.md) (`STH_synthetics.6`), [\[admonition_scientist_exile_2.GetName\] recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.20.md) (`STH_synthetics.20`), [La Sirena victorious](https://www.stnewhorizons.org/ai/events/STH_synthetics.25.md) (`STH_synthetics.25`), [Soji Asha Recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.32.md) (`STH_synthetics.32`), [Zhat Vash: Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.41.md) (`STH_synthetics.41`), [Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.56.md) (`STH_synthetics.56`), [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.103.md) (`STH_synthetics.103`)

## Flags set by this event

`admonition_scientist`, `alpha_beta_empire`, `coppelius_council`, `la_sirena_crew_backup`, `la_sirena_crew_no_backup`, `la_sirena_outcome_backup`, `la_sirena_outcome_no_backup`, `sth_event_country`, `warpcapable_age`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
