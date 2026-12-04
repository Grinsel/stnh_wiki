# Manually add Minors

- **Type:** Event
- **ID:** `sth_setup.2`
- **Listed in:** [Events > sth_setup](https://www.stnewhorizons.org/ai/events/groups/sth-setup.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_setup&selectedEvent=sth_setup.2](https://www.stnewhorizons.org/events.html?namespace=sth_setup&selectedEvent=sth_setup.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_setup` (faction: generic, category: misc, 7 events)
- **Title:** Manually add Minors (text key `sth_setup.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `q_room` ([image](https://www.stnewhorizons.org/pictures/q_room.webp))
- **Source file:** `STH_start_setup.txt`

## Description

These empires are considered some of the more well-known minor races, feel free to select them all or add each empire individually.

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

## Options (29)

1. Return to previous screen.
2. Add all Well Knowns.
3. Coridan Republic.
4. The Ba'ku.
5. Malcorian Chancellery.
6. Republic of Axanar.
7. Kobliad Resurgency
8. Alydians and Hotari.
9. Antaran Commonwealth.
10. Risa.
11. Capellan Tribes.
12. Pacificans.
13. Mari Cooperative.
14. Ocampa.
15. Barzan Planetary Republic.
16. Chalnoth Horde.
17. Brikarian Solidarity.
18. Ornara and Brekka.
19. Edo Unity.
20. Edosian Commission.
21. Elaysians.
22. Grazerite Herds.
23. Illyrian Meritocracy.
24. Kreetassans.
25. Ktarian Coalition.
26. Miradorn Alliance.
27. Mizar.
28. Ba'ul and Kelpiens.
29. Efrosian Ministry.

## Option 1 of 29: Return to previous screen.

Button text key: `sth_setup.1.d`

### Effects

- Custom Gui: STH Green Option
- Trigger event [sth_setup.1](https://www.stnewhorizons.org/ai/events/sth_setup.1.md)

### Triggers events

- [Manually add Minors](https://www.stnewhorizons.org/ai/events/sth_setup.1.md) (`sth_setup.1`)

## Option 2 of 29: Add all Well Knowns.

Button text key: `sth_setup.2.b`

### Effects

- Custom Gui: STH Green Option
- ***Behind the scenes:***
  - Create Coridan Republic: **yes**
  - Create Baku Community: **yes**
  - Create Malcorian Chancellery: **yes**
  - Create Antaran Commonwealth: **yes**
  - Create Risa Hedony: **yes**
  - Create Capellan Tribes: **yes**
  - Create Mari Cooperative: **yes**
  - Create Ocampan Commonwealth: **yes**
  - Create Barzan Planetary Republic: **yes**
  - Create Chalnoth Horde: **yes**
  - Create Brikar Solidarity: **yes**
  - Create Ornara Brekka: **yes**
  - Create Edo Unity: **yes**
  - Create Edosian Commission: **yes**
  - Create Elaysian Aristocracy: **yes**
  - Create Grazerite Herd Council: **yes**
  - Create Illyrian Meritocracy: **yes**
  - Create Kreetassan Chancellery: **yes**
  - Create Ktarian Coalition: **yes**
  - Create Miradorn Alliance: **yes**
  - Create Mizar Council Of Peace: **yes**
  - **If the following is true:**
    - Is Tng Era: **yes**
  - **Then do:**
    - Create Kelpian Duchies: **yes**
  - **If the following is true:**
    - Is Tng Era: **no**
  - **Then do:**
    - Create Baul Kelpians: **yes**
  - Create Axanari Republic: **yes**
  - Create Efrosian Ministry: **yes**
  - Create Kobliad Remnant: **yes**
  - Create Alydian Empire: **yes**
  - Create Hotari Sovereignty: **yes**
  - Set global flag *"coridan_republic_started"*
  - Set global flag *"baku_community_started"*
  - Set global flag *"malcorian_chancellery_started"*
  - Set global flag *"antaran_commonwealth_started"*
  - Set global flag *"risa_hedony_started"*
  - Set global flag *"capellan_tribes_started"*
  - Set global flag *"pacifica_started"*
  - Set global flag *"mari_cooperative_started"*
  - Set global flag *"ocampan_commonwealth_started"*
  - Set global flag *"barzan_planetary_republic_started"*
  - Set global flag *"chalnoth_horde_started"*
  - Set global flag *"ornara_brekka_started"*
  - Set global flag *"edo_unity_started"*
  - Set global flag *"edosian_commission_started"*
  - Set global flag *"elaysian_aristocracy_started"*
  - Set global flag *"grazerite_herd_council_started"*
  - Set global flag *"illyrian_meritocracy_started"*
  - Set global flag *"kreetassan_chancellery_started"*
  - Set global flag *"ktarian_coalition_started"*
  - Set global flag *"miradorn_alliance_started"*
  - Set global flag *"mizar_council_started"*
  - Set global flag *"baul_kelpians_started"*
  - Set global flag *"efrosian_ministry_started"*
  - Set global flag *"axanari_republic_started"*
  - Set global flag *"kobliad_remnant_started"*
  - Set global flag *"alydians_hotari_started"*
  - **If the following is true:**
    - Has Aquatics: **yes**
  - **Then do:**
    - Create Pacifican Selkie Alliance: **yes**
  - Set global flag *"set_any_minor_manually"*

### Flags set

`alydians_hotari_started`, `antaran_commonwealth_started`, `axanari_republic_started`, `baku_community_started`, `barzan_planetary_republic_started`, `baul_kelpians_started`, `capellan_tribes_started`, `chalnoth_horde_started`, `coridan_republic_started`, `edo_unity_started`, `edosian_commission_started`, `efrosian_ministry_started`, `elaysian_aristocracy_started`, `grazerite_herd_council_started`, `illyrian_meritocracy_started`, `kobliad_remnant_started`, `kreetassan_chancellery_started`, `ktarian_coalition_started`, `malcorian_chancellery_started`, `mari_cooperative_started`, `miradorn_alliance_started`, `mizar_council_started`, `ocampan_commonwealth_started`, `ornara_brekka_started`, `pacifica_started`, `risa_hedony_started`, `set_any_minor_manually`

## Option 3 of 29: Coridan Republic.

Button text key: `sth_setup.2.cor`

**Tooltip:** *The natives of Coridan III, appeared across Trek history and beta sources list the empire as an early member of the fledgling UFP with large dilithium deposits.* (key `sth_setup.2.cor.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"coridan_republic_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Coridan Planet

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** New Species Added to Map.
- ***Behind the scenes:***
  - Create Coridan Republic: **yes**
- Set global flag *"coridan_republic_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`coridan_republic_started`, `set_any_minor_manually`

## Option 4 of 29: The Ba'ku.

Button text key: `sth_setup.2.baku`

**Tooltip:** *Appeared in Star Trek: Insurrection as the ageless native species of the planet Ba'ku. Some of them can't swim.* (key `sth_setup.2.baku.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"baku_community_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Baku Homeworld

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** New Species Added to Map.
- ***Behind the scenes:***
  - Create Baku Community: **yes**
- Set global flag *"baku_community_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`baku_community_started`, `set_any_minor_manually`

## Option 5 of 29: Malcorian Chancellery.

Button text key: `sth_setup.2.mal`

**Tooltip:** *Appears in the TNG episode 'First Contact'.* (key `sth_setup.2.mal.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"malcorian_chancellery_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Malcor

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** New Species Added to Map.
- ***Behind the scenes:***
  - Create Malcorian Chancellery: **yes**
- Set global flag *"malcorian_chancellery_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`malcorian_chancellery_started`, `set_any_minor_manually`

## Option 6 of 29: Republic of Axanar.

Button text key: `sth_setup.2.axa`

### Requires

The option can only be picked if:

- **Not:** Global flag *"axanari_republic_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Axanar

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Species appear in Enterprise and hold the honour of being the first new Aliens of that show.
- ***Behind the scenes:***
  - Create Axanari Republic: **yes**
- Set global flag *"axanari_republic_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`axanari_republic_started`, `set_any_minor_manually`

## Option 7 of 29: Kobliad Resurgency

Button text key: `sth_setup.2.kobl`

### Requires

The option can only be picked if:

- **Not:** Global flag *"kobliad_remnant_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Kobliad

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** As seen in DS9 and ST:Resurgence.
- ***Behind the scenes:***
  - Create Kobliad Remnant: **yes**
- Set global flag *"kobliad_remnant_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`kobliad_remnant_started`, `set_any_minor_manually`

## Option 8 of 29: Alydians and Hotari.

Button text key: `sth_setup.2.res`

### Requires

The option can only be picked if:

- **Not:** Global flag *"alydians_hotari_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Alydia

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** As seen first and only seen in ST: Resurgence. Should they exist there will be a unique event for certain empires.
- ***Behind the scenes:***
  - Create Alydian Empire: **yes**
  - Create Hotari Sovereignty: **yes**
- Set global flag *"alydians_hotari_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`alydians_hotari_started`, `set_any_minor_manually`

## Option 9 of 29: Antaran Commonwealth.

Button text key: `sth_setup.2.ant`

**Tooltip:** *Made an appearance in both Enterprise and Lower Decks. The species were involved in a long war with the Denobulans prior to the events of Enterprise.* (key `sth_setup.2.ant.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"antaran_commonwealth_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Antares Prime

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** New Species Added to Map.
- ***Behind the scenes:***
  - Create Antaran Commonwealth: **yes**
- Set global flag *"antaran_commonwealth_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`antaran_commonwealth_started`, `set_any_minor_manually`

## Option 10 of 29: Risa.

Button text key: `sth_setup.2.risa`

**Tooltip:** *Who hasn't heard of Risa? All that is ours is yours.* (key `sth_setup.2.risa.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"risa_hedony_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Risa Pleasureworld

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** New Species Added to Map.
- ***Behind the scenes:***
  - Create Risa Hedony: **yes**
- Set global flag *"risa_hedony_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`risa_hedony_started`, `set_any_minor_manually`

## Option 11 of 29: Capellan Tribes.

Button text key: `sth_setup.2.cap`

**Tooltip:** *Species and planet appear in TOS and is expanded upon in the novels with the introduction of Leonard James Akaar.* (key `sth_setup.2.cap.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"capellan_tribes_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Capella

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** New Species Added to Map.
- ***Behind the scenes:***
  - Create Capellan Tribes: **yes**
- Set global flag *"capellan_tribes_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`capellan_tribes_started`, `set_any_minor_manually`

## Option 12 of 29: Pacificans.

Button text key: `sth_setup.2.pac`

**Tooltip:** *Available to those with the Aquatics DLC Only.* (key `sth_setup.2.pac.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"pacifica_started"* is set

### Shows if

The option is only shown if:

- Has Aquatics: **yes**
- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Pacifica

### Effects

- *Dialog only - no gameplay effects*
- ***Behind the scenes:***
  - Create Pacifican Selkie Alliance: **yes**
- Set global flag *"pacifica_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`pacifica_started`, `set_any_minor_manually`

## Option 13 of 29: Mari Cooperative.

Button text key: `sth_setup.2.mari`

**Tooltip:** *Telepathic race from the Delta Quadrant with rather strict views on violent thoughts.* (key `sth_setup.2.mari.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"mari_cooperative_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Mari

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** New Species Added to Map.
- ***Behind the scenes:***
  - Create Mari Cooperative: **yes**
- Set global flag *"mari_cooperative_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`mari_cooperative_started`, `set_any_minor_manually`

## Option 14 of 29: Ocampa.

Button text key: `sth_setup.2.oca`

**Tooltip:** *Made famous by Star Trek Voyager and the character Kes.* (key `sth_setup.2.oca.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"ocampan_commonwealth_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Ocampa V

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** New Species Added to Map.
- ***Behind the scenes:***
  - Create Ocampan Commonwealth: **yes**
- Set global flag *"ocampan_commonwealth_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`ocampan_commonwealth_started`, `set_any_minor_manually`

## Option 15 of 29: Barzan Planetary Republic.

Button text key: `sth_setup.2.bar`

**Tooltip:** *The Barzan's and their wormhole appeared in TNG, with Discovery expanding on them from their second series onwards.* (key `sth_setup.2.bar.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"barzan_planetary_republic_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: BarzanII

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** New Species Added to Map.
- ***Behind the scenes:***
  - Create Barzan Planetary Republic: **yes**
- Set global flag *"barzan_planetary_republic_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`barzan_planetary_republic_started`, `set_any_minor_manually`

## Option 16 of 29: Chalnoth Horde.

Button text key: `sth_setup.2.chal`

**Tooltip:** *Big and ugly, dont mess with them!* (key `sth_setup.2.chal.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"chalnoth_horde_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Chalna Planet

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** New Species Added to Map.
- ***Behind the scenes:***
  - Create Chalnoth Horde: **yes**
- Set global flag *"chalnoth_horde_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`chalnoth_horde_started`, `set_any_minor_manually`

## Option 17 of 29: Brikarian Solidarity.

Button text key: `sth_setup.2.brik`

**Tooltip:** *The big rock people from the novels and Rok-Tok (ST:PROD).* (key `sth_setup.2.brik.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"brikar_solidarity_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Brikar

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** New Species Added to Map.
- ***Behind the scenes:***
  - Create Brikar Solidarity: **yes**
- Set global flag *"brikar_solidarity_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`brikar_solidarity_started`, `set_any_minor_manually`

## Option 18 of 29: Ornara and Brekka.

Button text key: `sth_setup.2.or`

**Tooltip:** *Makes a memorable appearance in TNG episode 'Symbiosis'.* (key `sth_setup.2.or.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"ornara_brekka_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Ornara

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** New Species Added to Map.
- ***Behind the scenes:***
  - Create Ornara Brekka: **yes**
- Set global flag *"ornara_brekka_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`ornara_brekka_started`, `set_any_minor_manually`

## Option 19 of 29: Edo Unity.

Button text key: `sth_setup.2.edo`

**Tooltip:** *A rather lovely species, with a unique sense of dress... don't step on the flowers Wesley!* (key `sth_setup.2.edo.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"edo_unity_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Rubicun

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** New Species Added to Map.
- ***Behind the scenes:***
  - Create Edo Unity: **yes**
- Set global flag *"edo_unity_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`edo_unity_started`, `set_any_minor_manually`

## Option 20 of 29: Edosian Commission.

Button text key: `sth_setup.2.edos`

**Tooltip:** *Three armed species who were seen as part of TAS.* (key `sth_setup.2.edos.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"edosian_commission_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Edos

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** New Species Added to Map.
- ***Behind the scenes:***
  - Create Edosian Commission: **yes**
- Set global flag *"edosian_commission_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`edosian_commission_started`, `set_any_minor_manually`

## Option 21 of 29: Elaysians.

Button text key: `sth_setup.2.ela`

**Tooltip:** *Melora Pazlar appears as a representative of this race in DS9.* (key `sth_setup.2.ela.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"elaysian_aristocracy_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Elaysia

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** New Species Added to Map.
- ***Behind the scenes:***
  - Create Elaysian Aristocracy: **yes**
- Set global flag *"elaysian_aristocracy_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`elaysian_aristocracy_started`, `set_any_minor_manually`

## Option 22 of 29: Grazerite Herds.

Button text key: `sth_setup.2.graz`

**Tooltip:** *The Grazerites were a sentient, humanoid species, whose homeworld was a member of the United Federation of Planets by the late 24th century and held high-ranking positions within the Federation.* (key `sth_setup.2.graz.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"grazerite_herd_council_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Grazer Planet

### Effects

- *Dialog only - no gameplay effects*
- ***Behind the scenes:***
  - Create Grazerite Herd Council: **yes**
- Set global flag *"grazerite_herd_council_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`grazerite_herd_council_started`, `set_any_minor_manually`

## Option 23 of 29: Illyrian Meritocracy.

Button text key: `sth_setup.2.ill`

**Tooltip:** *A Number One species!* (key `sth_setup.2.ill.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"illyrian_meritocracy_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Illyria

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** New Species Added to Map.
- ***Behind the scenes:***
  - Create Illyrian Meritocracy: **yes**
- Set global flag *"illyrian_meritocracy_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`illyrian_meritocracy_started`, `set_any_minor_manually`

## Option 24 of 29: Kreetassans.

Button text key: `sth_setup.2.kree`

**Tooltip:** *Like good table manners, ritual cutting up of trees, don't let your Beagle pee on their trees!* (key `sth_setup.2.kree.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"kreetassan_chancellery_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Kreetassa

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** New Species Added to Map.
- ***Behind the scenes:***
  - Create Kreetassan Chancellery: **yes**
- Set global flag *"kreetassan_chancellery_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`kreetassan_chancellery_started`, `set_any_minor_manually`

## Option 25 of 29: Ktarian Coalition.

Button text key: `sth_setup.2.kta`

**Tooltip:** *Watch out their games are more addicitve than STNH.* (key `sth_setup.2.kta.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"ktarian_coalition_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Ktarian Planet

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** New Species Added to Map.
- ***Behind the scenes:***
  - Create Ktarian Coalition: **yes**
- Set global flag *"ktarian_coalition_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`ktarian_coalition_started`, `set_any_minor_manually`

## Option 26 of 29: Miradorn Alliance.

Button text key: `sth_setup.2.mir`

**Tooltip:** *The Miradorn were a spacefaring humanoid species from the Alpha Quadrant. According to Quark, they were typically known for being 'a quarrelsome people'.* (key `sth_setup.2.mir.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"miradorn_alliance_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Miradorn Planet

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** New Species Added to Map.
- ***Behind the scenes:***
  - Create Miradorn Alliance: **yes**
- Set global flag *"miradorn_alliance_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`miradorn_alliance_started`, `set_any_minor_manually`

## Option 27 of 29: Mizar.

Button text key: `sth_setup.2.miz`

**Tooltip:** *Mizarians valued peaceful non-resistance over confrontation; because of this reputation, they were conquered six times in a matter of three centuries. The Mizarians survived these invasions by offering absolutely no resistance.* (key `sth_setup.2.miz.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"mizar_council_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Mizar

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** New Species Added to Map.
- ***Behind the scenes:***
  - Create Mizar Council Of Peace: **yes**
- Set global flag *"mizar_council_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`mizar_council_started`, `set_any_minor_manually`

## Option 28 of 29: Ba'ul and Kelpiens.

Button text key: `sth_setup.2.kelp`

**Tooltip:** *Made famous in Star Trek Discovery, thanks to Saru and the awesome performance from Doug Jones.* (key `sth_setup.2.kelp.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"baul_kelpians_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Kaminar Kelpien Planet

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** New Species Added to Map.
- ***Behind the scenes:***
  - **If the following is true:**
    - Is Tng Era: **yes**
  - **Then do:**
    - Create Kelpian Duchies: **yes**
  - **If the following is true:**
    - Is Tng Era: **no**
  - **Then do:**
    - Create Baul Kelpians: **yes**
- Set global flag *"baul_kelpians_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`baul_kelpians_started`, `set_any_minor_manually`

## Option 29 of 29: Efrosian Ministry.

Button text key: `sth_setup.2.efr`

**Tooltip:** *Background species that hosted at least one Federation President and in the novels an engineer who helped design the Luna-Class.* (key `sth_setup.2.efr.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"efrosian_ministry_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Efros

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** New Species Added to Map.
- ***Behind the scenes:***
  - Create Efrosian Ministry: **yes**
- Set global flag *"efrosian_ministry_started"*
- Set global flag *"set_any_minor_manually"*

### Flags set

`efrosian_ministry_started`, `set_any_minor_manually`

## After Effects

Executed after the player has picked an option (whichever it is):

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

- [Manually add Minors](https://www.stnewhorizons.org/ai/events/sth_setup.1.md) (`sth_setup.1`) - via option 2 "Select from the well known minors."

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
- depth 4: [Manually add Minors](https://www.stnewhorizons.org/ai/events/sth_setup.2.md) (`sth_setup.2`) <- **this event**

## Flags set by this event

`alydians_hotari_started`, `antaran_commonwealth_started`, `axanari_republic_started`, `baku_community_started`, `barzan_planetary_republic_started`, `baul_kelpians_started`, `brikar_solidarity_started`, `capellan_tribes_started`, `chalnoth_horde_started`, `coridan_republic_started`, `edo_unity_started`, `edosian_commission_started`, `efrosian_ministry_started`, `elaysian_aristocracy_started`, `fixPortrait`, `grazerite_herd_council_started`, `illyrian_meritocracy_started`, `kobliad_remnant_started`, `kreetassan_chancellery_started`, `ktarian_coalition_started`, `malcorian_chancellery_started`, `mari_cooperative_started`, `miradorn_alliance_started`, `mizar_council_started`, `ocampan_commonwealth_started`, `ornara_brekka_started`, `pacifica_started`, `q_start_dummy`, `risa_hedony_started`, `set_any_minor_manually`, `the_q`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
