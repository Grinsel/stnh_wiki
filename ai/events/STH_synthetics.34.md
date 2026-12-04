# Broken Pieces

- **Type:** Event
- **ID:** `STH_synthetics.34`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.34](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.34)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** Broken Pieces (text key `STH_synthetics.34.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_coppeliusPlanet` ([image](https://www.stnewhorizons.org/pictures/coppeliusPlanet.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description

The planet was orbited by two red moons, a small dense class M world hidden from the galaxy until now. While Soji Asha was undergoing a ritual called the Zhal Makh, she had a vision that helped locate the world and the Androids that make Coppelius their home. The crew of La Sirena race towards the planet in an attempt to prevent the Zhat Vash from committing genocide.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"coppelius_spawned"*

## Options (1)

1. Stay on course.

## Option 1 of 1: Stay on course.

Button text key: `STH_synthetics.34.a`

### Effects

- **If the following is true:**
  - Galaxy Size: Lore Milky Way Galaxy Approx 3K+ Lore Star Systems 95+ Empires Star Charts Lore-Rich Static Galaxy The New Horizons Star Charts Map: The entire 4 Quadrants as shown in the official ST Star Charts inside one epic map. OR Galaxy Size: TNG Lore Milky Way Galaxy Approx 3K+ Lore Star Systems 95+ Empires TNG Scenario Star Charts Lore-Rich Static Galaxy Play in the Galaxy from the 23rd Century The New Horizons Lore Star Charts Map: The entire 4 Quadrants as shown in the official ST Star Charts inside one epic map. Dev Note: If you want to play as the Federation, please pick the United Federation of planets (2300) from the empire selection list and not United Earth.
- **Then do:**
  - **Pick a random system:**
    - **Where:**
      - Star flag *"android_homeworld"* is set
    - Remove star flag *"sealed_system"*
    - Remove star flag *"event_sealed"*
    - Remove modifier **"Sealed System"**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Planet Coppelius
    - **If the following is true:**
      - **None of the following:**
        - **For any country where:**
          - Country flag *"coppelius_council"* is set
    - **Then do:**
      - **Create a new species:**
        - Name: Organic Androids
        - Class: Android
        - Portrait: Organic Android
        - Homeworld: THIS
        - Namelist: Organic Android
        - **Traits:**
          - Trait: Android
          - Trait: Custom-Made
          - Trait: Biosynthetic
          - Ideal Planet Class: Class M-H (Torrid)
        - **Effect:**
          - Set species flag *"organic_android_species"*
          - Set species flag *"cybernetic_species"*
          - Set species flag *"organic_species"*
      - **Last Created Species:**
        - Remember this globally as target *"organic_android"*
      - **Create a new country:**
        - Name: Coppelius Council
        - Type: Primitive
        - Ignore Initial Colony Error: **yes**
        - Origin: Habitual Origins
        - Authority: Democratic
        - Name List: Organic Android
        - **Ethos:**
          - Ethic: Xenophile
          - Ethic: Pacifist
        - **Civics:**
          - Civic: Free Haven
          - Civic: Idealistic Foundation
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
        - **Effect:**
          - Set Graphical Culture: Generic 01
          - Set country flag *"coppelius_council"*
          - Set country flag *"sth_event_country"*
          - Set country flag *"warpcapable_age"*
          - Set country flag *"alpha_beta_empire"*
          - Set Pre Ftl Age: Warp-capable Age
          - Remember this globally as target *"coppelius_council"*
      - Transfer ownership to: Target "coppelius council"
    - Set Capital: **yes**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"coppelius_council"* is set
      - Remember this globally as target *"coppelius_council"*
      - **Owner Species:**
        - Set Species Homeworld: Prevprev
    - Transfer ownership to: Target "coppelius council"
    - **Generate Starting Pops:**
      - +300 Pops Species 1
      - Pops Ethic 1: Egalitarian
    - Build: **Regional Capitals**
    - Add district: **Agricultural District**
    - Add district: **Agricultural District**
- **Otherwise:**
  - **The capital planet:**
    - **Spawn System:**
      - Min Distance: at least 40
      - Max Distance: at most 80
      - Initializer: Coppelius
- Trigger event [STH_synthetics.35](https://www.stnewhorizons.org/ai/events/STH_synthetics.35.md) after 2 days
- **Every Playable Country:**
  - **Where:**
    - Has communications with Target "synthetic revolution country"
    - **Not:** Is the same as Target "synthetic revolution country"
  - Trigger event [STH_synthetics.100](https://www.stnewhorizons.org/ai/events/STH_synthetics.100.md)

### Triggers events

- [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.35.md) (`STH_synthetics.35`)
- [Planet of Androids found on Coppelius](https://www.stnewhorizons.org/ai/events/STH_synthetics.100.md) (`STH_synthetics.100`)

### Flags set

`alpha_beta_empire`, `coppelius_council`, `cybernetic_species`, `organic_android_species`, `organic_species`, `sth_event_country`, `warpcapable_age`

## Triggered By (3)

Events that fire this event:

- [A mysterious contact](https://www.stnewhorizons.org/ai/events/STH_synthetics.3.md) (`STH_synthetics.3`) - via option 4 "Hang on, we will find you."
- [Soji Asha Recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.32.md) (`STH_synthetics.32`) - via option 1 "Open the conduit."
- [Soji Asha dies](https://www.stnewhorizons.org/ai/events/STH_synthetics.33.md) (`STH_synthetics.33`) - via option 1 "Open the conduit."

## Triggers (2)

Events this event fires:

- [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.35.md) (`STH_synthetics.35`) - from option 1
- [Planet of Androids found on Coppelius](https://www.stnewhorizons.org/ai/events/STH_synthetics.100.md) (`STH_synthetics.100`) - from option 1

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`)
- depth 1: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) (`STH_admonition.136`)
- depth 2: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.122.md) (`STH_admonition.122`)
- depth 3: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.124.md) (`STH_admonition.124`)
- depth 4: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.125.md) (`STH_admonition.125`)
- depth 5: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.126.md) (`STH_admonition.126`)
- depth 6: [`STH_synthetics.1`](https://www.stnewhorizons.org/ai/events/STH_synthetics.1.md)
- depth 7: [A mysterious contact](https://www.stnewhorizons.org/ai/events/STH_synthetics.3.md) (`STH_synthetics.3`)
- depth 8: [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.34.md) (`STH_synthetics.34`) <- **this event**

## Flags set by this event

`alpha_beta_empire`, `coppelius_council`, `coppelius_spawned`, `cybernetic_species`, `organic_android_species`, `organic_species`, `sth_event_country`, `warpcapable_age`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
