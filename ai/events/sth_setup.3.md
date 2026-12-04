# Manually add Minors

- **Type:** Event
- **ID:** `sth_setup.3`
- **Listed in:** [Events > sth_setup](https://www.stnewhorizons.org/ai/events/groups/sth-setup.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_setup&selectedEvent=sth_setup.3](https://www.stnewhorizons.org/events.html?namespace=sth_setup&selectedEvent=sth_setup.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_setup` (faction: generic, category: misc, 7 events)
- **Title:** Manually add Minors (text key `sth_setup.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `q_room` ([image](https://www.stnewhorizons.org/pictures/q_room.webp))
- **Source file:** `STH_start_setup.txt`

## Description

These empires represent a trivia master's guide to Star Trek! Add these empires to your galaxy to flesh out your galaxy.

Select them all or add each empire individually.

## Trigger Conditions

The event can only fire if:

- Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is AI-controlled
  - Set country flag *"q_start_dummy"*
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:HumanSpecies
    - Name: Q
    - Gender: Male
    - +55 Set Age
    - +1 Skill
    - **Effect:**
      - Change Leader Portrait: CharQ
      - Set leader flag *"fixPortrait"*
      - Set leader flag *"the_q"*
  - **The newly created leader:**
    - Remember this as target *"the_q"*

## Options (39)

1. Return to previous screen.
2. Add all Well Knowns.
3. Ardanan Republic.
4. Ventaxians.
5. Draylaxian Federation.
6. Akritirian Regime.
7. Kressari Trading League.
8. Elas and Troy.
9. Antosian Republic.
10. Arbazian Federation.
11. Dozaria Syndicate.
12. Tarl Syndication.
13. Onlies Civilisation.
14. Mintakans.
15. Draconian Empire.
16. Coalition of Madena.
17. The Menk and Valakis.
18. Dorvan V.
19. Ekos and Zeon.
20. Atreides.
21. Lapeerian Dynasty.
22. Galardonian High Council.
23. Veridian IV.
24. Iotian Familes.
25. Hill People.
26. Torothian Clans.
27. Kelis' Species.
28. Akaali Republic.
29. Kiley Establishment.
30. Terralysium.
31. Altairian Confederacy.
32. Areore Flock.
33. Argelian Hedonisy.
34. Bandi Culture.
35. Doopler Duplacy.
36. Evora Regency.
37. Tarkalean Republic.
38. Caldonian Republic.
39. Xahean Regency Council.

## Option 1 of 39: Return to previous screen.

Button text key: `sth_setup.1.d`

### Effects

- Custom Gui: STH Green Option
- Trigger event [sth_setup.1](https://www.stnewhorizons.org/ai/events/sth_setup.1.md)

### Triggers events

- [Manually add Minors](https://www.stnewhorizons.org/ai/events/sth_setup.1.md) (`sth_setup.1`)

## Option 2 of 39: Add all Well Knowns.

Button text key: `sth_setup.2.b`

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Create Ardanan Republic: **yes**
  - Create Ventax Republic: **yes**
  - Create Draylaxian Federation: **yes**
  - Create Akritirian Regime: **yes**
  - Create Kressari Trading League: **yes**
  - Create Elas Troy: **yes**
  - Create Antosian Republic: **yes**
  - Create Arbazian Federation: **yes**
  - Create Dozaria Syndicate: **yes**
  - Create Tarl Syndication: **yes**
  - Create Onlies Civ: **yes**
  - Create Mintakan Nations: **yes**
  - Create Draconian Empire: **yes**
  - Create Madena Coalition: **yes**
  - Create Menk Valakis: **yes**
  - Create Dorvan Nations: **yes**
  - Create Ekos Zeon Civ: **yes**
  - Create Atreides Empire: **yes**
  - Create Lapeerian Dynasty: **yes**
  - Create Galardonian High Council: **yes**
  - Create Veridian Nation: **yes**
  - Create Iotian Families: **yes**
  - Create Hill Nations: **yes**
  - Create Torothian Clans: **yes**
  - Create Kelis Species: **yes**
  - Create Akaali Republic: **yes**
  - Create Kiley Establishment: **yes**
  - Create Terralysium: **yes**
  - Create Altairian Confederacy: **yes**
  - Create Areore Flock: **yes**
  - Create Argelian Hedonisy: **yes**
  - Create Denebian Union: **yes**
  - Create Doopler Duplacy: **yes**
  - Create Evora Regency: **yes**
  - Create Tarkalean Republic: **yes**
  - Create Caldonian Republic: **yes**
  - Create Xahean Council: **yes**
  - Create Axanari Republic: **yes**
  - Set global flag *"ardanan_republic_started"*
  - Set global flag *"ventax_republic_started"*
  - Set global flag *"draylaxian_federation_started"*
  - Set global flag *"akritirian_regime_started"*
  - Set global flag *"kressari_trading_league_started"*
  - Set global flag *"elas_troy_started"*
  - Set global flag *"antosian_republic_started"*
  - Set global flag *"mari_cooperative_started"*
  - Set global flag *"arbazian_federation_started"*
  - Set global flag *"create_dozaria_syndicate_started"*
  - Set global flag *"tarl_syndication_started"*
  - Set global flag *"onlies_civ_started"*
  - Set global flag *"mintakan_nations_started"*
  - Set global flag *"draconian_empire_started"*
  - Set global flag *"madena_coalition_started"*
  - Set global flag *"menk_valakis_started"*
  - Set global flag *"dorvan_nations_started"*
  - Set global flag *"ekos_zeon_civ_started"*
  - Set global flag *"atreides_empire_started"*
  - Set global flag *"lapeerian_dynasty_started"*
  - Set global flag *"galardonian_high_council_started"*
  - Set global flag *"veridian_nation_started"*
  - Set global flag *"iotian_families_started"*
  - Set global flag *"hill_nations_started"*
  - Set global flag *"torothian_clans_started"*
  - Set global flag *"kelis_species_started"*
  - Set global flag *"akaali_republic_started"*
  - Set global flag *"kiley_establishment_started"*
  - Set global flag *"terralysium_started"*
  - Set global flag *"altairian_confederacy_started"*
  - Set global flag *"areore_flock_started"*
  - Set global flag *"argelian_hedonisy_started"*
  - Set global flag *"denebian_union_started"*
  - Set global flag *"doopler_duplacy_started"*
  - Set global flag *"evora_regency_started"*
  - Set global flag *"tarkalean_republic_started"*
  - Set global flag *"caldonian_republic_started"*
  - Set global flag *"xahean_council_started"*
  - Set global flag *"set_any_minor_manually"*

### Flags set

`akaali_republic_started`, `akritirian_regime_started`, `altairian_confederacy_started`, `antosian_republic_started`, `arbazian_federation_started`, `ardanan_republic_started`, `areore_flock_started`, `argelian_hedonisy_started`, `atreides_empire_started`, `caldonian_republic_started`, `create_dozaria_syndicate_started`, `denebian_union_started`, `doopler_duplacy_started`, `dorvan_nations_started`, `draconian_empire_started`, `draylaxian_federation_started`, `ekos_zeon_civ_started`, `elas_troy_started`, `evora_regency_started`, `galardonian_high_council_started`, `hill_nations_started`, `iotian_families_started`, `kelis_species_started`, `kiley_establishment_started`, `kressari_trading_league_started`, `lapeerian_dynasty_started`, `madena_coalition_started`, `mari_cooperative_started`, `menk_valakis_started`, `mintakan_nations_started`, `onlies_civ_started`, `set_any_minor_manually`, `tarkalean_republic_started`, `tarl_syndication_started`, `terralysium_started`, `torothian_clans_started`, `ventax_republic_started`, `veridian_nation_started`, `xahean_council_started`

## Option 3 of 39: Ardanan Republic.

Button text key: `sth_setup.3.ard`

**Tooltip:** *Famed for the Anti-Grav city of Stratos in the TOS episode 'The Cloud Minders'.* (key `sth_setup.3.ard.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"ardanan_republic_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Ardana

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** New Species Added to Map.
- ***Behind the scenes:***
  - Create Ardanan Republic: **yes**
- Set global flag *"ardanan_republic_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`ardanan_republic_started`, `set_any_minor_manually`

## Option 4 of 39: Ventaxians.

Button text key: `sth_setup.3.ven`

### Requires

The option can only be picked if:

- **Not:** Global flag *"ventax_republic_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Ventax II

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Sth Setup.2.Ven.Response
- ***Behind the scenes:***
  - Create Ventax Republic: **yes**
- Set global flag *"ventax_republic_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`set_any_minor_manually`, `ventax_republic_started`

## Option 5 of 39: Draylaxian Federation.

Button text key: `sth_setup.3.dra`

**Tooltip:** *Feline species famous for perhaps, 1,2 or 3 things in particular.* (key `sth_setup.3.dra.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"draylaxian_federation_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Draylax

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Feline species famous for perhaps, 1,2 or 3 things in particular.
- ***Behind the scenes:***
  - Create Draylaxian Federation: **yes**
- Set global flag *"draylaxian_federation_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`draylaxian_federation_started`, `set_any_minor_manually`

## Option 6 of 39: Akritirian Regime.

Button text key: `sth_setup.3.akr`

**Tooltip:** *Delta Quadrant empire with a harsh draconian justice system.* (key `sth_setup.3.akr.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"akritirian_regime_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Akritiri

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Delta Quadrant empire with a harsh draconian justice system.
- ***Behind the scenes:***
  - Create Akritirian Regime: **yes**
- Set global flag *"akritirian_regime_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`akritirian_regime_started`, `set_any_minor_manually`

## Option 7 of 39: Kressari Trading League.

Button text key: `sth_setup.3.kre`

**Tooltip:** *Reptillian species close to the Cardassian Border known for selling Botanical DNA.* (key `sth_setup.3.kre.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"kressari_trading_league_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Kressari Prime

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Reptillian species close to the Cardassian Border known for selling Botanical DNA.
- ***Behind the scenes:***
  - Create Kressari Trading League: **yes**
- Set global flag *"kressari_trading_league_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`kressari_trading_league_started`, `set_any_minor_manually`

## Option 8 of 39: Elas and Troy.

Button text key: `sth_setup.3.elt`

**Tooltip:** *Think Greek mythology, but with more TOS era Trek!* (key `sth_setup.3.elt.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"elas_troy_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Elas

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Think Greek mythology, but with more TOS era Trek!
- ***Behind the scenes:***
  - Create Elas Troy: **yes**
- Set global flag *"elas_troy_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`elas_troy_started`, `set_any_minor_manually`

## Option 9 of 39: Antosian Republic.

Button text key: `sth_setup.3.ant`

**Tooltip:** *Native to the planet Antos IV and famous for their benevolence and peaceful pursuits... according to Spock.* (key `sth_setup.3.ant.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"antosian_republic_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Dorofane

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Native to the planet Antos IV and famous for their benevolence and peaceful pursuits... according to Spock.
- ***Behind the scenes:***
  - Create Antosian Republic: **yes**
- Set global flag *"antosian_republic_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`antosian_republic_started`, `set_any_minor_manually`

## Option 10 of 39: Arbazian Federation.

Button text key: `sth_setup.3.arba`

**Tooltip:** *A Federation member world with whom the Bolian Ambassador Vadosia described as rather repressed.* (key `sth_setup.3.arba.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"arbazian_federation_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Arbazan

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** A Federation member world with whom the Bolian Ambassador Vadosia described as rather repressed.
- ***Behind the scenes:***
  - Create Arbazian Federation: **yes**
- Set global flag *"arbazian_federation_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`arbazian_federation_started`, `set_any_minor_manually`

## Option 11 of 39: Dozaria Syndicate.

Button text key: `sth_setup.3.doz`

### Requires

The option can only be picked if:

- **Not:** Global flag *"dozaria_syndicate_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Dozaria2

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Sth Setup.2.Doz.Tooltip
- ***Behind the scenes:***
  - Create Dozaria Syndicate: **yes**
- Set global flag *"dozaria_syndicate_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`dozaria_syndicate_started`, `set_any_minor_manually`

## Option 12 of 39: Tarl Syndication.

Button text key: `sth_setup.3.tarl`

**Tooltip:** *Green skilled race featuring in the TOS novel, Planet of Judgment.* (key `sth_setup.3.tarl.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"tarl_syndication_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Tarl

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Green skilled race featuring in the TOS novel, Planet of Judgment.
- ***Behind the scenes:***
  - Create Tarl Syndication: **yes**
- Set global flag *"tarl_syndication_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`set_any_minor_manually`, `tarl_syndication_started`

## Option 13 of 39: Onlies Civilisation.

Button text key: `sth_setup.3.onlies`

**Tooltip:** *Earth-like planet that was devastated by a horrific degenerative disease and is now populated entirely by impossibly old children.* (key `sth_setup.3.onlies.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"onlies_civ_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Miri

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Earth-like planet that was devastated by a horrific degenerative disease and is now populated entirely by impossibly old children.
- ***Behind the scenes:***
  - Create Onlies Civ: **yes**
- Set global flag *"onlies_civ_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`onlies_civ_started`, `set_any_minor_manually`

## Option 14 of 39: Mintakans.

Button text key: `sth_setup.3.min`

**Tooltip:** *You should ask yourself, Who Watches the Watchers?* (key `sth_setup.3.min.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"mintakan_nations_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Mintaka

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** You should ask yourself, Who Watches the Watchers?
- ***Behind the scenes:***
  - Create Mintakan Nations: **yes**
- Set global flag *"mintakan_nations_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`mintakan_nations_started`, `set_any_minor_manually`

## Option 15 of 39: Draconian Empire.

Button text key: `sth_setup.3.drac`

**Tooltip:** *Reptilian species from Draconia, may have also appeared on Doctor Who.* (key `sth_setup.3.drac.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"draconian_empire_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Sigma Draconis

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Reptilian species from Draconia, may have also appeared on Doctor Who.
- ***Behind the scenes:***
  - Create Draconian Empire: **yes**
- Set global flag *"draconian_empire_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`draconian_empire_started`, `set_any_minor_manually`

## Option 16 of 39: Coalition of Madena.

Button text key: `sth_setup.3.mad`

**Tooltip:** *The Coalition of Madena was an interplanetary alliance of two inhabited planets in the Omega Sagitta system, Atlec and Straleb. Both worlds were populated by a humanoid race who colonized the system during the 22nd century, and co-existed, according to Jean-Luc Picard, 'under a precarious but successful treaty'.* (key `sth_setup.3.mad.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"madena_coalition_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Atlec

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The Coalition of Madena was an interplanetary alliance of two inhabited planets in the Omega Sagitta system, Atlec and Straleb. Both worlds were populated by a humanoid race who colonized the system during the 22nd century, and co-existed, according to Jean-Luc Picard, 'under a precarious but successful treaty'.
- ***Behind the scenes:***
  - Create Madena Coalition: **yes**
- Set global flag *"madena_coalition_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`madena_coalition_started`, `set_any_minor_manually`

## Option 17 of 39: The Menk and Valakis.

Button text key: `sth_setup.3.menk`

**Tooltip:** *Appeared in Enterprise Series 1. In which Phlox faced a moral dilemma.* (key `sth_setup.3.menk.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"menk_valakis_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Valakis Prime

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** New Species Added to Map.
- ***Behind the scenes:***
  - Create Menk Valakis: **yes**
- Set global flag *"menk_valakis_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`menk_valakis_started`, `set_any_minor_manually`

## Option 18 of 39: Dorvan V.

Button text key: `sth_setup.3.dor`

**Tooltip:** *North American Indian tribe who settled on the planet of Dorvan V, in what would later become the DMZ.* (key `sth_setup.3.dor.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"dorvan_nations_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Dorvan

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** North American Indian tribe who settled on the planet of Dorvan V, in what would later become the DMZ.
- ***Behind the scenes:***
  - Create Dorvan Nations: **yes**
- Set global flag *"dorvan_nations_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`dorvan_nations_started`, `set_any_minor_manually`

## Option 19 of 39: Ekos and Zeon.

Button text key: `sth_setup.3.ekos`

**Tooltip:** *The result of non-interference gone very wrong. From the TOS episode 'Patterns of Force'.* (key `sth_setup.3.ekos.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"ekos_zeon_civ_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Ekos

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The result of non-interference gone very wrong. From the TOS episode 'Patterns of Force'.
- ***Behind the scenes:***
  - Create Ekos Zeon Civ: **yes**
- Set global flag *"ekos_zeon_civ_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`ekos_zeon_civ_started`, `set_any_minor_manually`

## Option 20 of 39: Atreides.

Button text key: `sth_setup.3.atr`

**Tooltip:** *A tip of the hat to Frank Herbert's Dune novels.* (key `sth_setup.3.atr.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"atreides_empire_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Arrakis

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** New Species Added to Map.
- ***Behind the scenes:***
  - Create Atreides Empire: **yes**
- Set global flag *"atreides_empire_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`atreides_empire_started`, `set_any_minor_manually`

## Option 21 of 39: Lapeerian Dynasty.

Button text key: `sth_setup.3.lap`

**Tooltip:** *The empire involved in Carol Freeman's First First Contact.* (key `sth_setup.3.lap.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"lapeerian_dynasty_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Laaperia Planet

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The empire involved in Carol Freeman's First First Contact.
- ***Behind the scenes:***
  - Create Lapeerian Dynasty: **yes**
- Set global flag *"lapeerian_dynasty_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`lapeerian_dynasty_started`, `set_any_minor_manually`

## Option 22 of 39: Galardonian High Council.

Button text key: `sth_setup.3.gal`

**Tooltip:** *First seen in the pilot of Lower Decks, friendly culture... mind the spiders and bugs!* (key `sth_setup.3.gal.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"galardonian_high_council_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Galardon Planet

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** First seen in the pilot of Lower Decks, friendly culture... mind the spiders and bugs!
- ***Behind the scenes:***
  - Create Galardonian High Council: **yes**
- Set global flag *"galardonian_high_council_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`galardonian_high_council_started`, `set_any_minor_manually`

## Option 23 of 39: Veridian IV.

Button text key: `sth_setup.3.ver`

**Tooltip:** *A famous Starship was once hot-dropped onto a planet in their neighborhood during Star Trek Generations.* (key `sth_setup.3.ver.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"veridian_nation_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Veridian Iv

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** A famous Starship was once hot-dropped onto a planet in their neighborhood during Star Trek Generations.
- ***Behind the scenes:***
  - Create Veridian Nation: **yes**
- Set global flag *"veridian_nation_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`set_any_minor_manually`, `veridian_nation_started`

## Option 24 of 39: Iotian Familes.

Button text key: `sth_setup.3.iot`

**Tooltip:** *The result of leaving Chicago Mobs of the Twenties unattended during a visit to the planet in TOS 'A Piece of the Action'.* (key `sth_setup.3.iot.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"iotian_families_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Iotia

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The result of leaving Chicago Mobs of the Twenties unattended during a visit to the planet in TOS 'A Piece of the Action'.
- ***Behind the scenes:***
  - Create Iotian Families: **yes**
- Set global flag *"iotian_families_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`iotian_families_started`, `set_any_minor_manually`

## Option 25 of 39: Hill People.

Button text key: `sth_setup.3.hill`

**Tooltip:** *Home of a pre-warp civilisation and the Mugatos.* (key `sth_setup.3.hill.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"hill_nations_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Neural

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Home of a pre-warp civilisation and the Mugatos.
- ***Behind the scenes:***
  - Create Hill Nations: **yes**
- Set global flag *"hill_nations_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`hill_nations_started`, `set_any_minor_manually`

## Option 26 of 39: Torothian Clans.

Button text key: `sth_setup.3.tor`

**Tooltip:** *One of several clans of an unnamed race native to an unnamed planet. They were the ruling caste on the planet, where they lived in Torothan City, and were opposed by Zobral's clan of rebels.* (key `sth_setup.3.tor.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"torothian_clans_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Toroth Prime

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** One of several clans of an unnamed race native to an unnamed planet. They were the ruling caste on the planet, where they lived in Torothan City, and were opposed by Zobral's clan of rebels.
- ***Behind the scenes:***
  - Create Torothian Clans: **yes**
- Set global flag *"torothian_clans_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`set_any_minor_manually`, `torothian_clans_started`

## Option 27 of 39: Kelis' Species.

Button text key: `sth_setup.3.kel`

**Tooltip:** *Humanoid species native to Kelis' homeworld, a Class L planet located in the Delta Quadrant. Individuals of the species believed in the existence of beings whom they referred to as Eternals.* (key `sth_setup.3.kel.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"kelis_species_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Kelis Prime

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Humanoid species native to Kelis' homeworld, a Class L planet located in the Delta Quadrant. Individuals of the species believed in the existence of beings whom they referred to as Eternals.
- ***Behind the scenes:***
  - Create Kelis Species: **yes**
- Set global flag *"kelis_species_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`kelis_species_started`, `set_any_minor_manually`

## Option 28 of 39: Akaali Republic.

Button text key: `sth_setup.3.akaa`

**Tooltip:** *Pre-industrial civilisation seen in ENT 'Civilization' who later achieve warp travel by the 32nd Century.* (key `sth_setup.3.akaa.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"akaali_republic_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Akaali

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Pre-industrial civilisation seen in ENT 'Civilization' who later achieve warp travel by the 32nd Century.
- ***Behind the scenes:***
  - Create Akaali Republic: **yes**
- Set global flag *"akaali_republic_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`akaali_republic_started`, `set_any_minor_manually`

## Option 29 of 39: Kiley Establishment.

Button text key: `sth_setup.3.kil`

**Tooltip:** *Natives of Kiley 279 as seen in ST SNW opening episode.* (key `sth_setup.3.kil.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"kiley_establishment_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Kiley 279

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Natives of Kiley 279 as seen in ST SNW opening episode.
- ***Behind the scenes:***
  - Create Kiley Establishment: **yes**
- Set global flag *"kiley_establishment_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`kiley_establishment_started`, `set_any_minor_manually`

## Option 30 of 39: Terralysium.

Button text key: `sth_setup.3.ter`

**Tooltip:** *It was inhabited by Humans transplanted there by time traveler Gabrielle Burnham, who they revered as the Red Angel.* (key `sth_setup.3.ter.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"terralysium_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Terralysium

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** It was inhabited by Humans transplanted there by time traveler Gabrielle Burnham, who they revered as the Red Angel.
- ***Behind the scenes:***
  - Create Terralysium: **yes**
- Set global flag *"terralysium_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`set_any_minor_manually`, `terralysium_started`

## Option 31 of 39: Altairian Confederacy.

Button text key: `sth_setup.3.alt`

**Tooltip:** *Referenced across Star Trek in particular in the 'Amok Time' episode.* (key `sth_setup.3.alt.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"altairian_confederacy_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Altairian Homeworld

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** New Species Added to Map.
- ***Behind the scenes:***
  - Create Altairian Confederacy: **yes**
- Set global flag *"altairian_confederacy_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`altairian_confederacy_started`, `set_any_minor_manually`

## Option 32 of 39: Areore Flock.

Button text key: `sth_setup.3.are`

**Tooltip:** *Debuting in 'ST Lower Decks' when Peanut Hamper crash lands on their planet to her dismay.* (key `sth_setup.3.are.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"areore_flock_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Areolus

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Debuting in 'ST Lower Decks' when Peanut Hamper crash lands on their planet to her dismay.
- ***Behind the scenes:***
  - Create Areore Flock: **yes**
- Set global flag *"areore_flock_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`areore_flock_started`, `set_any_minor_manually`

## Option 33 of 39: Argelian Hedonisy.

Button text key: `sth_setup.3.arg`

**Tooltip:** *The Argelians are a humanoid species from the planet Argelius II in the Beta Quadrant. Some Argelians distinguish themselves by the street they lived on. From TOS 'Wolf in the Fold'.* (key `sth_setup.3.arg.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"argelian_hedonisy_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Nelpia

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The Argelians are a humanoid species from the planet Argelius II in the Beta Quadrant. Some Argelians distinguish themselves by the street they lived on. From TOS 'Wolf in the Fold'.
- ***Behind the scenes:***
  - Create Argelian Hedonisy: **yes**
- Set global flag *"argelian_hedonisy_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`argelian_hedonisy_started`, `set_any_minor_manually`

## Option 34 of 39: Bandi Culture.

Button text key: `sth_setup.3.dene`

**Tooltip:** *Humanoid natives, the Bandi culture were referenced in 'Encounter at Farpoint'.* (key `sth_setup.3.dene.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"denebian_union_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Khlaha Homeworld

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Humanoid natives, the Bandi culture were referenced in 'Encounter at Farpoint'.
- ***Behind the scenes:***
  - Create Denebian Union: **yes**
- Set global flag *"denebian_union_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`denebian_union_started`, `set_any_minor_manually`

## Option 35 of 39: Doopler Duplacy.

Button text key: `sth_setup.3.doop`

**Tooltip:** *Perhaps the most annoying new race introduced in STLD... oh no they're duplicating!* (key `sth_setup.3.doop.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"doopler_duplacy_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Doopler

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Perhaps the most annoying new race introduced in STLD... oh no they're duplicating!
- ***Behind the scenes:***
  - Create Doopler Duplacy: **yes**
- Set global flag *"doopler_duplacy_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`doopler_duplacy_started`, `set_any_minor_manually`

## Option 36 of 39: Evora Regency.

Button text key: `sth_setup.3.ev`

**Tooltip:** *Diminutive species seen at the start of 'Star Trek Insurrection'.* (key `sth_setup.3.ev.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"evora_regency_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Evora

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Diminutive species seen at the start of 'Star Trek Insurrection'.
- ***Behind the scenes:***
  - Create Evora Regency: **yes**
- Set global flag *"evora_regency_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`evora_regency_started`, `set_any_minor_manually`

## Option 37 of 39: Tarkalean Republic.

Button text key: `sth_setup.3.tark`

**Tooltip:** *Referenced throughout trek history, but first seen in Enterprise's Regeneration episode, in which the Borg took a shine to them.* (key `sth_setup.3.tark.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"tarkalean_republic_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Evora

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Referenced throughout trek history, but first seen in Enterprise's Regeneration episode, in which the Borg took a shine to them.
- ***Behind the scenes:***
  - Create Tarkalean Republic: **yes**
- Set global flag *"tarkalean_republic_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`set_any_minor_manually`, `tarkalean_republic_started`

## Option 38 of 39: Caldonian Republic.

Button text key: `sth_setup.3.cal`

**Tooltip:** *Caldonians are a tall humanoid species with dark brown skin. They have a large cranium that housed their advanced brains perfect for negotiating the sale of the Barzan wormhole in TNG's The Price.* (key `sth_setup.3.cal.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"caldonian_republic_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Caldonia

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Caldonians are a tall humanoid species with dark brown skin. They have a large cranium that housed their advanced brains perfect for negotiating the sale of the Barzan wormhole in TNG's The Price.
- ***Behind the scenes:***
  - Create Caldonian Republic: **yes**
- Set global flag *"caldonian_republic_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`caldonian_republic_started`, `set_any_minor_manually`

## Option 39 of 39: Xahean Regency Council.

Button text key: `sth_setup.3.xah`

**Tooltip:** *Having appeared in the DIS short trek episode and then again in Series 2, this species is an expert in manipulating Dilithium.* (key `sth_setup.3.xah.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"xahean_council_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Xahea Planet

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Having appeared in the DIS short trek episode and then again in Series 2, this species is an expert in manipulating Dilithium.
- ***Behind the scenes:***
  - Create Xahean Council: **yes**
- Set global flag *"xahean_council_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`set_any_minor_manually`, `xahean_council_started`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"q_start_dummy"* is set
    - **Pick a random owned leader:**
      - **Where:**
        - Leader flag *"the_q"* is set
      - **Kill leader:**
        - Show Notification: **no**
    - Remove country flag *"q_start_dummy"*

## Triggered By (1)

Events that fire this event:

- [Manually add Minors](https://www.stnewhorizons.org/ai/events/sth_setup.1.md) (`sth_setup.1`) - via option 3 "Select from the obscure minors."

## Triggers (1)

Events this event fires:

- [Manually add Minors](https://www.stnewhorizons.org/ai/events/sth_setup.1.md) (`sth_setup.1`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [Manually add Minors](https://www.stnewhorizons.org/ai/events/sth_setup.1.md) (`sth_setup.1`)
- depth 4: [Manually add Minors](https://www.stnewhorizons.org/ai/events/sth_setup.3.md) (`sth_setup.3`) <- **this event**

## Flags set by this event

`akaali_republic_started`, `akritirian_regime_started`, `altairian_confederacy_started`, `antosian_republic_started`, `arbazian_federation_started`, `ardanan_republic_started`, `areore_flock_started`, `argelian_hedonisy_started`, `atreides_empire_started`, `caldonian_republic_started`, `create_dozaria_syndicate_started`, `denebian_union_started`, `doopler_duplacy_started`, `dorvan_nations_started`, `dozaria_syndicate_started`, `draconian_empire_started`, `draylaxian_federation_started`, `ekos_zeon_civ_started`, `elas_troy_started`, `evora_regency_started`, `fixPortrait`, `galardonian_high_council_started`, `hill_nations_started`, `iotian_families_started`, `kelis_species_started`, `kiley_establishment_started`, `kressari_trading_league_started`, `lapeerian_dynasty_started`, `madena_coalition_started`, `mari_cooperative_started`, `menk_valakis_started`, `mintakan_nations_started`, `onlies_civ_started`, `q_start_dummy`, `set_any_minor_manually`, `tarkalean_republic_started`, `tarl_syndication_started`, `terralysium_started`, `the_q`, `torothian_clans_started`, `ventax_republic_started`, `veridian_nation_started`, `xahean_council_started`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
