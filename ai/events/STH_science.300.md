# Starfleet Science and Engineering

- **Type:** Event
- **ID:** `STH_science.300`
- **Listed in:** [Events > STH_science](https://www.stnewhorizons.org/ai/events/groups/sth-science.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_science&selectedEvent=STH_science.300](https://www.stnewhorizons.org/events.html?namespace=STH_science&selectedEvent=STH_science.300)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_science` (faction: generic, category: misc, 29 events)
- **Title:** Starfleet Science and Engineering (text key `STH_science.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `jstation_room` ([image](https://www.stnewhorizons.org/pictures/jstation_room.webp))
- **Source file:** `STH_naval_science_events.txt`

## Description

\[Root.GetRulerTitle\], welcome to our R&D department, where crucial technologies can be added to our research options or researched at our orbital facilities.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_science_diplomacy_engaged"*

## Options (30)

1. Investigate the potential of Spore Technology.
2. Project Galaxy.
3. Project Galaxy.
4. Investigate the new Odyssey Class.
5. Research the Raven Class Science Ship.
6. Research the Xahean Dilithium Mastery.
7. Investigate the Omega Particle.
8. Research Breen Weapon.
9. Hostile World Colonisation.
10. Sulfuric World Terraforming.
11. Research the NX Beta Squadron.
12. Research the Discovery & Endeavour Classes.
13. Edison, Shran and Ranger Refit.
14. Research Farragut (Bellerophon) Class
15. Research the Loknar Class.
16. Research the Proxima Class.
17. Research the Shangri-La Class.
18. Research the Loknar Refit.
19. Research the Proxima Refit.
20. Research the Spokane Refit.
21. Research the Akyazi Class.
22. Research the Pegasus Refit.
23. Research the Phoenix Class Science Ship.
24. Research the Typhon Class.
25. Research the Achilles Class.
26. Research the Vigilant Class Refit.
27. Research the Century & Gagarin Classes.
28. Research the Dauntless Class.
29. Research the Pathfinder, Polaris and Excalibur Class.
30. Back.

## Option 1 of 30: Investigate the potential of Spore Technology.

Button text key: `STH_science.300.spore`

### Requires

The option can only be picked if:

- Years passed: more than 98
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 1500

### Shows if

The option is only shown if:

- Has Tng Era Scenario: **no**
- Country flag *"united_federation_of_planets"* is set
- Has researched **Advanced Cruiser Blueprints**
- **Not:** Has researched **Displacement Hub Spore Drive**
- Discovery Era:

### Effects

- Gain Energy Credits -1500, Physics Research -50
- Add Research Option: Displacement Hub Spore Drive
- Set country flag *"naval_science_researching"* (30 days)
- **Add Tech Progress:**
  - Tech: Displacement Hub Spore Drive
  - +0.25 Progress
- **If the following is true:**
  - **Not:** Country flag *"paulstahmets_spawned"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:HumanSpecies
    - Name: Paul Stamets
    - Gender: Male
    - +26 Set Age
    - +3 Skill
    - Randomize Traits: **no**
    - Custom Catch Phrase: Let's dance for science.
    - Custom Description: Commander Paul Stamets was a male Human astromycologist and Starfleet officer who was pivotal in the invention of the SPORE drive.
    - **Traits:**
      - Trait: Expertise: Voidcraft
      - Trait: Spark of Genius
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"paulstahmets"*
      - Change Leader Portrait: Paul Stamets
      - Hero Recruit Message: **yes**
      - Set leader flag *"stnh_hero_leader"*
      - **Change Leader Birthday:**
        - BIRTHDAY: 2222
  - **The newly created leader:**
    - Remember this as target *"Stamets"*
  - Set country flag *"paulstahmets_spawned"*

### Flags set

`naval_science_researching`, `paulstahmets`, `paulstahmets_spawned`, `stnh_hero_leader`

## Option 2 of 30: Project Galaxy.

Button text key: `STH_science.300.gal`

### Requires

The option can only be picked if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 1500

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set
- Has researched **Civilian Industries**
- **Not:** Has researched **The Galaxy Project**
- Is Tng Era: **no**
- Years passed: more than 202

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Gain Energy Credits -1500, Engineering Research -150
- Add Research Option: The Galaxy Project
- **Add Tech Progress:**
  - Tech: The Galaxy Project
  - +0.9 Progress
- Add Research Option: Galaxy Project Design Principles
- **Add Tech Progress:**
  - Tech: The Galaxy Project
  - +0.75 Progress

### Flags set

`naval_science_researching`

## Option 3 of 30: Project Galaxy.

Button text key: `STH_science.300.gal`

### Requires

The option can only be picked if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 1500

### Shows if

The option is only shown if:

- Is Tng Era: **yes**
- Country flag *"united_federation_of_planets"* is set
- Has researched **Civilian Industries**
- **Not:** Has researched **The Galaxy Project**
- Years passed: more than 50

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Gain Energy Credits -1500, Engineering Research -150
- Add Research Option: The Galaxy Project
- **Add Tech Progress:**
  - Tech: The Galaxy Project
  - +0.95 Progress
- Add Research Option: Galaxy Project Design Principles
- **Add Tech Progress:**
  - Tech: The Galaxy Project
  - +0.95 Progress

### Flags set

`naval_science_researching`

## Option 4 of 30: Investigate the new Odyssey Class.

Button text key: `STH_science.300.oddy`

### Requires

The option can only be picked if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 1500

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set
- Has researched **Future-Tech Overhaul**
- Has researched **Advanced Heavy Escort Prototype**
- **Not:** Has researched **Future-Tech Starship Design**
- **Any one of:**
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: at least 230
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: at least 84

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Gain Energy Credits -1500, Engineering Research -150
- Add Research Option: Future-Tech Starship Design
- **Add Tech Progress:**
  - Tech: Future-Tech Starship Design
  - +0.6 Progress

### Flags set

`naval_science_researching`

## Option 5 of 30: Research the Raven Class Science Ship.

Button text key: `STH_science.300.rav`

### Requires

The option can only be picked if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 1500
  - **Not:** Country flag *"civ_raven_buildable"* is set

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set
- Has researched **Galaxy Project Design Principles**
- **Not:** Has researched **Raven Class Refit**

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Gain Energy Credits -1500, Engineering Research -50
- Add Research Option: Raven Class Refit
- **Add Tech Progress:**
  - Tech: Raven Class Refit
  - +0.85 Progress
- ***Behind the scenes:***
  - Trigger event [STH_science.310](https://www.stnewhorizons.org/ai/events/STH_science.310.md) after 5 days (random delay up to 10 days)

### Triggers events

- [Raven Class Science Ship](https://www.stnewhorizons.org/ai/events/STH_science.310.md) (`STH_science.310`)

### Flags set

`naval_science_researching`

## Option 6 of 30: Research the Xahean Dilithium Mastery.

Button text key: `STH_science.300.xah`

**Tooltip:** *Unlocks the Xahean Dilithium mastery technology, which can provide a boost to your dilithium production.* (key `STH_science.300.xah.tooltip`)

### Requires

The option can only be picked if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 500
  - **Not:** Country flag *"xahean_tech_researching"* is set

### Shows if

The option is only shown if:

- **For any subject where:**
  - Country flag *"xahean_council"* is set
- Country flag *"united_federation_of_planets"* is set
- **Not:** Has researched **Production Ready Dilithium incubator**

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Gain Energy Credits -500, Engineering Research -50
- Set country flag *"xahean_tech_researching"*
- ***Behind the scenes:***
  - Trigger event [STH_science.311](https://www.stnewhorizons.org/ai/events/STH_science.311.md) after 400 days (random delay up to 10 days)

### Triggers events

- [Xahean Dilithium Manufacturing](https://www.stnewhorizons.org/ai/events/STH_science.311.md) (`STH_science.311`)

### Flags set

`naval_science_researching`, `xahean_tech_researching`

## Option 7 of 30: Investigate the Omega Particle.

Button text key: `STH_science.300.omega`

### Requires

The option can only be picked if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 1500

### Shows if

The option is only shown if:

- Has researched **Thermionic Reactions**
- **Not:** Has researched **Omega Molecule**

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Gain Energy Credits -1500, Engineering Research -500
- Add Research Option: Omega Molecule
- **Add Tech Progress:**
  - Tech: Omega Molecule
  - +0.05 Progress

### Flags set

`naval_science_researching`

## Option 8 of 30: Research Breen Weapon.

Button text key: `STH_science.300.breen`

### Requires

The option can only be picked if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 1500

### Shows if

The option is only shown if:

- **For any subject where:**
  - Country flag *"breen_confederacy"* is set
- **Not:** Has researched **Energy Dissipator**

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Gain Energy Credits -1500, Engineering Research -90
- Set country flag *"unlocked_breen_weapons"*
- Add Research Option: Energy Dissipator
- **Add Tech Progress:**
  - Tech: Energy Dissipator
  - +0.05 Progress

### Flags set

`naval_science_researching`, `unlocked_breen_weapons`

## Option 9 of 30: Hostile World Colonisation.

Button text key: `STH_science.300.tholian`

### Requires

The option can only be picked if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 1500

### Shows if

The option is only shown if:

- **For any subject where:**
  - Country flag *"tholian_assembly"* is set OR Country flag *"sheliak_corporate"* is set
- **Not:** Has researched **Hostile Planet Colonisation**

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Set country flag *"tech_colonize_y_class_allowed"*
- Gain Energy Credits -1500, Society Research -200
- Add Research Option: Hostile Planet Colonisation
- **Add Tech Progress:**
  - Tech: Hostile Planet Colonisation
  - +0.05 Progress

### Flags set

`naval_science_researching`, `tech_colonize_y_class_allowed`

## Option 10 of 30: Sulfuric World Terraforming.

Button text key: `STH_science.300.aquatic`

### Requires

The option can only be picked if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 1500

### Shows if

The option is only shown if:

- **For any subject where:**
  - Country flag *"monean_maritime_sovereignty"* is set OR Country flag *"pacifican_selkie_alliance"* is set OR Country flag *"chelarian_sovereignty"* is set
- **Not:** Has researched **Sulfuric World Terraforming**

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Set country flag *"sulphuric_colonisation_allowed"*
- Gain Energy Credits -1500, Society Research -200
- Add Research Option: Sulfuric World Terraforming
- **Add Tech Progress:**
  - Tech: Sulfuric World Terraforming
  - +0.25 Progress

### Flags set

`naval_science_researching`, `sulphuric_colonisation_allowed`

## Option 11 of 30: Research the NX Beta Squadron.

Button text key: `STH_science.300.nxbeta`

### Requires

The option can only be picked if:

- **Not:** Has researched **NX Beta Blueprints**
- **Not:** Country flag *"nx_beta_research_option"* is set
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 100

### Shows if

The option is only shown if:

- Is Tng Era: **no**
- Has adopted tradition **Tr Ufp Ships Adopt**

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Set country flag *"nx_beta_research_option"*
- Small Fixed Energy Cost: **yes**
- Add Research Option: NX Beta Blueprints
- **Add Tech Progress:**
  - Tech: NX Beta Blueprints
  - +0.8 Progress

### Flags set

`naval_science_researching`, `nx_beta_research_option`

## Option 12 of 30: Research the Discovery & Endeavour Classes.

Button text key: `STH_science.300.discovery`

### Requires

The option can only be picked if:

- **Not:** Has researched **NX Discovery Plans**
- **Not:** Country flag *"nx_discovery_research_option"* is set
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 100

### Shows if

The option is only shown if:

- Is Tng Era: **no**
- Has adopted tradition **Getting from There to Here**

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Small Fixed Energy Cost: **yes**
- Add Research Option: NX Discovery Plans
- Set country flag *"nx_discovery_research_option"*
- **Add Tech Progress:**
  - Tech: NX Discovery Plans
  - +0.9 Progress

### Flags set

`naval_science_researching`, `nx_discovery_research_option`

## Option 13 of 30: Edison, Shran and Ranger Refit.

Button text key: `STH_science.300.ranger`

### Requires

The option can only be picked if:

- **Not:** Has researched **Age of Discovery**
- Has adopted tradition **The Age of Discovery**
- **Not:** Country flag *"ranger_research_option"* is set
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 110

### Shows if

The option is only shown if:

- Is Tng Era: **no**
- Has adopted tradition **The Age of Discovery**

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Set country flag *"ranger_research_option"*
- Small Fixed Energy Cost: **yes**
- Add Research Option: Age of Discovery
- **Add Tech Progress:**
  - Tech: Age of Discovery
  - +0.1 Progress

### Flags set

`naval_science_researching`, `ranger_research_option`

## Option 14 of 30: Research Farragut (Bellerophon) Class

Button text key: `STH_science.300.farragut`

### Requires

The option can only be picked if:

- **Not:** Has researched **A Quality of Mercy**
- **Not:** Country flag *"farragut_research_option"* is set
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 120

### Shows if

The option is only shown if:

- Is Tng Era: **no**
- Has adopted tradition **The Age of Discovery**

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Set country flag *"farragut_research_option"*
- Small Fixed Energy Cost: **yes**
- Add Research Option: A Quality of Mercy
- **Add Tech Progress:**
  - Tech: A Quality of Mercy
  - +0.33 Progress

### Flags set

`farragut_research_option`, `naval_science_researching`

## Option 15 of 30: Research the Loknar Class.

Button text key: `STH_science.300.loknar`

### Requires

The option can only be picked if:

- **Not:** Country flag *"loknar_research_option"* is set
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 120

### Shows if

The option is only shown if:

- Is Tng Era: **no**
- Has adopted tradition **The Original Voyages**

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Set country flag *"loknar_research_option"*
- Small Fixed Energy Cost: **yes**
- Add Research Option: Loknar Class Multi-Mission Vessel
- **Add Tech Progress:**
  - Tech: Loknar Class Multi-Mission Vessel
  - +0.1 Progress

### Flags set

`loknar_research_option`, `naval_science_researching`

## Option 16 of 30: Research the Proxima Class.

Button text key: `STH_science.300.proxima`

### Requires

The option can only be picked if:

- **Not:** Country flag *"proxima_research_option"* is set
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 120

### Shows if

The option is only shown if:

- Is Tng Era: **no**
- Has adopted tradition **The Original Voyages**

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Set country flag *"proxima_research_option"*
- Small Fixed Energy Cost: **yes**
- Add Research Option: Proxima Class Experimental Battleship
- **Add Tech Progress:**
  - Tech: Proxima Class Experimental Battleship
  - +0.15 Progress

### Flags set

`naval_science_researching`, `proxima_research_option`

## Option 17 of 30: Research the Shangri-La Class.

Button text key: `STH_science.300.shang`

### Requires

The option can only be picked if:

- **Not:** Has researched **Krause Inspired Design Aesthetics**
- **Not:** Country flag *"shangri_la_research_option"* is set
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 130

### Shows if

The option is only shown if:

- Has adopted tradition **Big Screen Adventures**

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Set country flag *"shangri_la_research_option"*
- Gain Energy Credits -130
- Add Research Option: Krause Inspired Design Aesthetics
- **Add Tech Progress:**
  - Tech: Krause Inspired Design Aesthetics
  - +0.25 Progress

### Flags set

`naval_science_researching`, `shangri_la_research_option`

## Option 18 of 30: Research the Loknar Refit.

Button text key: `STH_science.300.lok2`

### Requires

The option can only be picked if:

- **Not:** Country flag *"loknar_2_research_option"* is set
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 130

### Shows if

The option is only shown if:

- Has adopted tradition **Big Screen Adventures**
- Has researched **Loknar Class Multi-Mission Vessel**

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Set country flag *"loknar_2_research_option"*
- Gain Energy Credits -130
- Add Research Option: Loknar Class Refit
- **Add Tech Progress:**
  - Tech: Loknar Class Refit
  - +0.15 Progress

### Flags set

`loknar_2_research_option`, `naval_science_researching`

## Option 19 of 30: Research the Proxima Refit.

Button text key: `STH_science.300.prox2`

### Requires

The option can only be picked if:

- **Not:** Country flag *"proxima_2_research_option"* is set
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 130

### Shows if

The option is only shown if:

- Has adopted tradition **Big Screen Adventures**
- Has researched **Proxima Class Experimental Battleship**

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Set country flag *"proxima_2_research_option"*
- Gain Energy Credits -130
- Add Research Option: Proxima Class Refit Blueprints
- **Add Tech Progress:**
  - Tech: Proxima Class Refit Blueprints
  - +0.15 Progress

### Flags set

`naval_science_researching`, `proxima_2_research_option`

## Option 20 of 30: Research the Spokane Refit.

Button text key: `STH_science.300.spokane`

### Requires

The option can only be picked if:

- Has researched **Exploration Cruiser Blueprints**
- **Not:** Country flag *"spokane_research_option"* is set
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 130

### Shows if

The option is only shown if:

- Has adopted tradition **Big Screen Adventures**

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Gain Energy Credits -130
- Set country flag *"spokane_research_option"*
- Add Research Option: Spokane Class Refit
- **Add Tech Progress:**
  - Tech: Spokane Class Refit
  - +0.15 Progress

### Flags set

`naval_science_researching`, `spokane_research_option`

## Option 21 of 30: Research the Akyazi Class.

Button text key: `STH_science.300.akyazi`

### Requires

The option can only be picked if:

- **Not:** Has researched **Border Patrol Scout**
- **Not:** Country flag *"akyazi_research_option"* is set
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 130

### Shows if

The option is only shown if:

- Has adopted tradition **Big Screen Adventures**

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Gain Energy Credits -130
- Set country flag *"akyazi_research_option"*
- Add Research Option: Border Patrol Scout
- **Add Tech Progress:**
  - Tech: Border Patrol Scout
  - +0.2 Progress

### Flags set

`akyazi_research_option`, `naval_science_researching`

## Option 22 of 30: Research the Pegasus Refit.

Button text key: `STH_science.300.pegasus`

### Requires

The option can only be picked if:

- **Not:** Country flag *"pegasus_research_option"* is set
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 130

### Shows if

The option is only shown if:

- Has researched **Exploration Cruiser Blueprints**

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Gain Energy Credits -130
- Set country flag *"pegasus_research_option"*
- Add Research Option: Pegasus Class Refit
- **Add Tech Progress:**
  - Tech: Pegasus Class Refit
  - +0.45 Progress

### Flags set

`naval_science_researching`, `pegasus_research_option`

## Option 23 of 30: Research the Phoenix Class Science Ship.

Button text key: `STH_science.300.eleos`

**Tooltip:** *SS Eleos as seen in ST:PIC S3 refit of the science ship.* (key `STH_science.300.eleos.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Has researched **Mariposas Medical Frontier**
- Has researched **Civilian Industries**
- **Not:** Country flag *"eleos_research_option"* is set
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 140

### Shows if

The option is only shown if:

- Has adopted tradition **The Next Generation and Beyond**

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Set country flag *"eleos_research_option"*
- Gain Energy Credits -140, Unity -100
- Add Research Option: Mariposas Medical Frontier
- **Add Tech Progress:**
  - Tech: Mariposas Medical Frontier
  - +0.33 Progress

### Flags set

`eleos_research_option`, `naval_science_researching`

## Option 24 of 30: Research the Typhon Class.

Button text key: `STH_science.300.typ`

### Requires

The option can only be picked if:

- **Not:** Has researched **Typhon Class Carrier**
- Has adopted tradition **The Next Generation and Beyond**
- Has researched **Heavy Escort Blueprints**
- **Not:** Country flag *"typhoon_research_option"* is set
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 140

### Shows if

The option is only shown if:

- Has adopted tradition **The Next Generation and Beyond**

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Set country flag *"typhoon_research_option"*
- Gain Energy Credits -140
- Add Research Option: Typhon Class Carrier
- **Add Tech Progress:**
  - Tech: Typhon Class Carrier
  - +0.2 Progress

### Flags set

`naval_science_researching`, `typhoon_research_option`

## Option 25 of 30: Research the Achilles Class.

Button text key: `STH_science.300.ach`

### Requires

The option can only be picked if:

- **Not:** Has researched **Achilles Class Blueprints**
- Has adopted tradition **The Next Generation and Beyond**
- Has researched **Heavy Escort Blueprints**
- **Not:** Country flag *"achilles_research_option"* is set
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 160

### Shows if

The option is only shown if:

- Has adopted tradition **The Next Generation and Beyond**

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Set country flag *"achilles_research_option"*
- Medium Fixed Energy Cost: **yes**
- Add Research Option: Achilles Class Blueprints
- **Add Tech Progress:**
  - Tech: Achilles Class Blueprints
  - +0.65 Progress

### Flags set

`achilles_research_option`, `naval_science_researching`

## Option 26 of 30: Research the Vigilant Class Refit.

Button text key: `STH_science.300.vig`

### Requires

The option can only be picked if:

- **Not:** Has researched **Vigilant Class Refit**
- Has adopted tradition **The Next Generation and Beyond**
- Has researched **Heavy Escort Blueprints**
- **None of these:**
  - Country flag *"vigilant_research_option"* is set
  - Has researched **Vigilant Class Refit**
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 160

### Shows if

The option is only shown if:

- Has adopted tradition **The Next Generation and Beyond**

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Set country flag *"vigilant_research_option"*
- Medium Fixed Energy Cost: **yes**
- Add Research Option: Vigilant Class Refit
- **Add Tech Progress:**
  - Tech: Vigilant Class Refit
  - +0.85 Progress

### Flags set

`naval_science_researching`, `vigilant_research_option`

## Option 27 of 30: Research the Century & Gagarin Classes.

Button text key: `STH_science.300.cent`

### Requires

The option can only be picked if:

- **Not:** Has researched **Century Class Advanced Explorer**
- Has adopted tradition **The Next Generation and Beyond**
- Has researched **Streamlined Hull Design**
- **Not:** Country flag *"century_research_option"* is set
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 140

### Shows if

The option is only shown if:

- Has adopted tradition **The Next Generation and Beyond**

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Gain Energy Credits -140
- Set country flag *"century_research_option"*
- Add Research Option: Century Class Advanced Explorer
- **Add Tech Progress:**
  - Tech: Century Class Advanced Explorer
  - +0.2 Progress

### Flags set

`century_research_option`, `naval_science_researching`

## Option 28 of 30: Research the Dauntless Class.

Button text key: `STH_science.300.daunt`

### Requires

The option can only be picked if:

- **Not:** Has researched **Long Range Slipstream Prototype**
- Has adopted tradition **Ships of the Line Traditions Finished**
- Has researched **Streamlined Hull Design**
- **Not:** Country flag *"dauntless_research_option"* is set
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 150

### Shows if

The option is only shown if:

- Has adopted tradition **Ships of the Line Traditions Finished**

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Gain Energy Credits -150
- Set country flag *"dauntless_research_option"*
- Add Research Option: Long Range Slipstream Prototype
- **Add Tech Progress:**
  - Tech: Long Range Slipstream Prototype
  - +0.2 Progress

### Flags set

`dauntless_research_option`, `naval_science_researching`

## Option 29 of 30: Research the Pathfinder, Polaris and Excalibur Class.

Button text key: `STH_science.300.future`

### Requires

The option can only be picked if:

- **Not:** Has researched **The Future Generation Ships**
- Has researched **Future-Tech Starship Design**
- **Not:** Country flag *"future_research_option"* is set
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 200

### Shows if

The option is only shown if:

- Has ascension perk **Starfleet Ships of the Line**

### Effects

- Set country flag *"naval_science_researching"* (30 days)
- Medium Fixed Energy Cost: **yes**
- Set country flag *"future_research_option"*
- Add Research Option: The Future Generation Ships
- **Add Tech Progress:**
  - Tech: The Future Generation Ships
  - +0.45 Progress

### Flags set

`future_research_option`, `naval_science_researching`

## Option 30 of 30: Back.

Button text key: `STH_science.10.z`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_science.10](https://www.stnewhorizons.org/ai/events/STH_science.10.md)
  - Remove country flag *"naval_science_diplomacy_engaged"*

### Triggers events

- [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.10.md) (`STH_science.10`)

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Remove country flag *"naval_science_diplomacy_engaged"*

## Triggered By (1)

Events that fire this event:

- [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.10.md) (`STH_science.10`) - via option 4 "Research rare or special technologies."

## Triggers (3)

Events this event fires:

- [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.10.md) (`STH_science.10`) - from option 30
- [Raven Class Science Ship](https://www.stnewhorizons.org/ai/events/STH_science.310.md) (`STH_science.310`) - from option 5
- [Xahean Dilithium Manufacturing](https://www.stnewhorizons.org/ai/events/STH_science.311.md) (`STH_science.311`) - from option 6

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.10.md) (`STH_science.10`)
- depth 10: [Starfleet Science and Engineering](https://www.stnewhorizons.org/ai/events/STH_science.300.md) (`STH_science.300`) <- **this event**

## Flags set by this event

`achilles_research_option`, `akyazi_research_option`, `century_research_option`, `dauntless_research_option`, `eleos_research_option`, `farragut_research_option`, `future_research_option`, `loknar_2_research_option`, `loknar_research_option`, `naval_science_diplomacy_engaged`, `naval_science_researching`, `nx_beta_research_option`, `nx_discovery_research_option`, `paulstahmets`, `paulstahmets_spawned`, `pegasus_research_option`, `proxima_2_research_option`, `proxima_research_option`, `ranger_research_option`, `shangri_la_research_option`, `spokane_research_option`, `stnh_hero_leader`, `sulphuric_colonisation_allowed`, `tech_colonize_y_class_allowed`, `typhoon_research_option`, `unlocked_breen_weapons`, `vigilant_research_option`, `xahean_tech_researching`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
