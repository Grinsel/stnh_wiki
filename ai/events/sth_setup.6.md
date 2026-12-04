# Empires of the Alpha and Beta Quadrants

- **Type:** Event
- **ID:** `sth_setup.6`
- **Listed in:** [Events > sth_setup](https://www.stnewhorizons.org/ai/events/groups/sth-setup.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_setup&selectedEvent=sth_setup.6](https://www.stnewhorizons.org/events.html?namespace=sth_setup&selectedEvent=sth_setup.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_setup` (faction: generic, category: misc, 7 events)
- **Title:** Empires of the Alpha and Beta Quadrants (text key `sth_setup.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `q_room` ([image](https://www.stnewhorizons.org/pictures/q_room.webp))
- **Source file:** `STH_start_setup.txt`

## Description

Please select which empires from the Alpha and Beta Quadrants you would like to manually add to the playthrough. Remember that the Major powers are automatically included in each map.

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

## Options (43)

1. Return to previous screen.
2. Federation Founders.
3. Acamarian Sovereignty.
4. Anticans & Selay.
5. Antedians.
6. Aurelians.
7. Bajoran Republic.
8. Betazoids.
9. Breen Confederacy.
10. Bynar Domains.
11. Benzar and Bolias.
12. Caitian Union.
13. Cheronites.
14. Chelarians (Chelons).
15. Deltans.
16. Flaxian Hegemony.
17. Gorn.
18. Husnock Ascendency.
19. Kessok.
20. Kzinti Empire.
21. Holy Order of the Kinshaya.
22. Kriosians and Valtese.
23. Lissepians.
24. Lurians.
25. Lyran Star Empire.
26. Hydran Kingdom
27. Medusans.
28. Morali States.
29. Nausicaan.
30. Orion Free States.
31. Pakleds.
32. Son'a Command.
33. Saurians.
34. Sheliak Corporate.
35. Talarian Republic.
36. The Children of Tama.
37. Tholian Assembly.
38. Tiburons.
39. Tzenkethi Coalition.
40. Valerian Freeholds.
41. Xepolite Guilds.
42. Yridians.
43. Zakdorn Alliance.

## Option 1 of 43: Return to previous screen.

Button text key: `sth_setup.1.d`

### Effects

- Custom Gui: STH Green Option
- Trigger event [sth_setup.5](https://www.stnewhorizons.org/ai/events/sth_setup.5.md)

### Triggers events

- [Manually add Majors](https://www.stnewhorizons.org/ai/events/sth_setup.5.md) (`sth_setup.5`)

## Option 2 of 43: Federation Founders.

Button text key: `sth_setup.6.fed`

**Tooltip:** *Due to the mechanics involved the Federation Founders must be added together. Including - Andorians, Vulcans, Tellarites, Rigellians, Denobulans and Trill.* (key `sth_setup.6.fed.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"federation_founders_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Vulcan

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Many consider these to be the core races of the Alpha and Beta Quadrants, when you think of the UFP, you'll think of these species.
- ***Behind the scenes:***
  - Create Andorian Empire: **yes**
  - Create Vulcan High Command: **yes**
  - Create Tellarian Technocracy: **yes**
  - Create Denobulan Unity: **yes**
  - Create Rigellian Consortium: **yes**
  - Create Trill Republic: **yes**
- Set global flag *"federation_founders_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`federation_founders_started`, `set_any_major_manually`

## Option 3 of 43: Acamarian Sovereignty.

Button text key: `sth_setup.6.aca`

### Requires

The option can only be picked if:

- **Not:** Global flag *"acamarian_sovereignty_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Acamar

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Appearing as a sovereign empire in TNG's season 5.
- ***Behind the scenes:***
  - Create Acamarian Sovereignty: **yes**
- Set global flag *"acamarian_sovereignty_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`acamarian_sovereignty_started`, `set_any_major_manually`

## Option 4 of 43: Anticans & Selay.

Button text key: `sth_setup.6.antsel`

**Tooltip:** *Two waring species from the Beta Renner System with a history of eating each other!* (key `sth_setup.6.antsel.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"anticans_selay_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Draylax

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Two waring species from the Beta Renner System with a history of eating each other!
- ***Behind the scenes:***
  - Create Antican Packs: **yes**
  - Create Selay Clutches: **yes**
- Set global flag *"anticans_selay_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`anticans_selay_started`, `set_any_major_manually`

## Option 5 of 43: Antedians.

Button text key: `sth_setup.6.ant`

**Tooltip:** *Antedians are fish-like in appearance, but of similar size as many other humanoids and capable of bipedal motion. Worf liked them, Lwaxana Troi thought they looked like dinner.* (key `sth_setup.6.ant.response`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"antedian_shoals_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Antican Homeworld

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Antedians are fish-like in appearance, but of similar size as many other humanoids and capable of bipedal motion. Worf liked them, Lwaxana Troi thought they looked like dinner.
- ***Behind the scenes:***
  - Create Antedian Shoals: **yes**
- Set global flag *"antedian_shoals_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`antedian_shoals_started`, `set_any_major_manually`

## Option 6 of 43: Aurelians.

Button text key: `sth_setup.6.aur`

**Tooltip:** *The Aurelians are an ornithoid species who have been associated with the Federation since at least the mid-23rd century. Most frequently seen in the various animated Trek series.* (key `sth_setup.6.aur.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"aurelian_parliaments_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Aurelia

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The Aurelians are an ornithoid species who have been associated with the Federation since at least the mid-23rd century. Most frequently seen in the various animated Trek series.
- ***Behind the scenes:***
  - Create Aurelian Parliaments: **yes**
- Set global flag *"aurelian_parliaments_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`aurelian_parliaments_started`, `set_any_major_manually`

## Option 7 of 43: Bajoran Republic.

Button text key: `sth_setup.6.baj`

**Tooltip:** *May the Prophets guide you my child.* (key `sth_setup.6.baj.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"bajoran_republic_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Bajor

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** May the Prophets guide you my child.
- ***Behind the scenes:***
  - Create Bajoran Republic: **yes**
- Set global flag *"bajoran_republic_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`bajoran_republic_started`, `set_any_major_manually`

## Option 8 of 43: Betazoids.

Button text key: `sth_setup.6.bet`

**Tooltip:** *Well known species seen in TNG known for their telepathic skills and the Troi family.* (key `sth_setup.6.bet.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"betazoid_houses_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Betazed

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Well known species seen in TNG known for their telepathic skills and the Troi family.
- ***Behind the scenes:***
  - Create Betazoid Houses: **yes**
- Set global flag *"betazoid_houses_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`betazoid_houses_started`, `set_any_major_manually`

## Option 9 of 43: Breen Confederacy.

Button text key: `sth_setup.6.bre`

**Tooltip:** *The Breen are a reclusive, powerful, and warlike humanoid race native to the planet Breen in the Alpha Quadrant. Shrouded in mystery, the Breen are also one of the most underestimated races inhabiting that quadrant of space.* (key `sth_setup.6.bre.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"breen_confederacy_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Breen Prime

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The Breen are a reclusive, powerful, and warlike humanoid race native to the planet Breen in the Alpha Quadrant. Shrouded in mystery, the Breen are also one of the most underestimated races inhabiting that quadrant of space.
- ***Behind the scenes:***
  - Create Breen Confederacy: **yes**
- Set global flag *"breen_confederacy_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`breen_confederacy_started`, `set_any_major_manually`

## Option 10 of 43: Bynar Domains.

Button text key: `sth_setup.6.byn`

### Requires

The option can only be picked if:

- **Not:** Global flag *"bynar_domains_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Dozaria2

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** 01001000 01100101 01101100 01101100 01101111 00100000 01100110 01110010 01101111 01101101 00100000 01010000 01000100 01000111.
- ***Behind the scenes:***
  - Create Bynar Domains: **yes**
- Set global flag *"bynar_domains_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`bynar_domains_started`, `set_any_major_manually`

## Option 11 of 43: Benzar and Bolias.

Button text key: `sth_setup.6.bb`

**Tooltip:** *Everyone's favourite Blue skinned races.* (key `sth_setup.6.bb.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"benzarbolas_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Benzar

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Everyone's favourite Blue skinned races.
- ***Behind the scenes:***
  - Create Benzarian Commonwealth: **yes**
  - Create Bolian League: **yes**
- Set global flag *"benzarbolas_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`benzarbolas_started`, `set_any_major_manually`

## Option 12 of 43: Caitian Union.

Button text key: `sth_setup.6.cat`

**Tooltip:** *More than just cats in coats! First seen in TAS before cameoing in multiple films.* (key `sth_setup.6.cat.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"caitian_union_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Cait

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** More than just cats in coats! First seen in TAS before cameoing in multiple films.
- ***Behind the scenes:***
  - Create Caitian Union: **yes**
- Set global flag *"caitian_union_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`caitian_union_started`, `set_any_major_manually`

## Option 13 of 43: Cheronites.

Button text key: `sth_setup.6.che`

**Tooltip:** *Black and White, or White and Black race appearing in TOS: Let That Be Your Last Battlefield.* (key `sth_setup.6.che.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"cheronite_nation_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Cheron

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Black and White, or White and Black race appearing in TOS: Let That Be Your Last Battlefield.
- ***Behind the scenes:***
  - Create Cheronite Nation: **yes**
- Set global flag *"cheronite_nation_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`cheronite_nation_started`, `set_any_major_manually`

## Option 14 of 43: Chelarians (Chelons).

Button text key: `sth_setup.6.chel`

**Tooltip:** *First appearing in TMP and confusingly named Rigellian, we've adapted this race based on appearances in Apocrypha.* (key `sth_setup.6.chel.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"chelarian_sovereignty_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Cheron Prime

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** First appearing in TMP and confusingly named Rigellian, we've adapted this race based on appearances in Apocrypha.
- ***Behind the scenes:***
  - Create Chelarian Sovereignty: **yes**
- Set global flag *"chelarian_sovereignty_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`chelarian_sovereignty_started`, `set_any_major_manually`

## Option 15 of 43: Deltans.

Button text key: `sth_setup.6.del`

**Tooltip:** *Another race that debuted in TMP and most recently season 2 of ST:PIC, they are physically indistinguishable from Humans but are identified by their bald scalps.* (key `sth_setup.6.del.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"deltan_union_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Dhei

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Another race that debuted in TMP and most recently season 2 of ST:PIC, they are physically indistinguishable from Humans but are identified by their bald scalps.
- ***Behind the scenes:***
  - Create Deltan Union: **yes**
- Set global flag *"deltan_union_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`deltan_union_started`, `set_any_major_manually`

## Option 16 of 43: Flaxian Hegemony.

Button text key: `sth_setup.6.fla`

### Requires

The option can only be picked if:

- **Not:** Global flag *"flaxian_hegemony_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Flaxia

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Sth Setup.6.Fla.Response
- ***Behind the scenes:***
  - Create Flaxian Hegemony: **yes**
- Set global flag *"flaxian_hegemony_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`flaxian_hegemony_started`, `set_any_major_manually`

## Option 17 of 43: Gorn.

Button text key: `sth_setup.6.gor`

**Tooltip:** *Reptile species that first appeared in TOS and again throughout Trek history, most recently with terrifying new characteristics in SNW series 1.* (key `sth_setup.6.gor.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"gorn_empire_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Gornar

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Sth Setup.3.Gor.Tooltip
- ***Behind the scenes:***
  - Create Gorn Empire: **yes**
- Set global flag *"gorn_empire_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`gorn_empire_started`, `set_any_major_manually`

## Option 18 of 43: Husnock Ascendency.

Button text key: `sth_setup.6.hus`

**Tooltip:** *An aggressive and hostile race thought extinct, however anything is possible in STNH.* (key `sth_setup.6.hus.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"husnock_ascendency_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Hus

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** An aggressive and hostile race thought extinct, however anything is possible in STNH.
- ***Behind the scenes:***
  - Create Husnock Ascendency: **yes**
- Set global flag *"husnock_ascendency_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`husnock_ascendency_started`, `set_any_major_manually`

## Option 19 of 43: Kessok.

Button text key: `sth_setup.6.kes`

**Tooltip:** *Appearing in arguably one of the best ST games, Bridge Commander, we couldnt wait to bring them into the mod.* (key `sth_setup.6.kes.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"kessok_heliolatry_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Kessok

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Appearing in arguably one of the best ST games, Bridge Commander, we couldnt wait to bring them into the mod.
- ***Behind the scenes:***
  - Create Kessok Heliolatry: **yes**
- Set global flag *"kessok_heliolatry_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`kessok_heliolatry_started`, `set_any_major_manually`

## Option 20 of 43: Kzinti Empire.

Button text key: `sth_setup.6.kzi`

**Tooltip:** *Aggressive Feline species that went to war with Earth on at least 4 occassions, they have only appeared in the animated shows.* (key `sth_setup.6.kzi.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"kzinti_empire_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Kzinti Planet

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Aggressive Feline species that went to war with Earth on at least 4 occassions, they have only appeared in the animated shows.
- ***Behind the scenes:***
  - Create Kzinti Empire: **yes**
- Set global flag *"kzinti_empire_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`kzinti_empire_started`, `set_any_major_manually`

## Option 21 of 43: Holy Order of the Kinshaya.

Button text key: `sth_setup.6.kho`

**Tooltip:** *Another novel only species of bat-like military theocrasists, why wouldnt we want them in the mod??* (key `sth_setup.6.kho.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"kinshayaHolyOrder_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Janalwa

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Another novel only species of bat-like military theocrasists, why wouldnt we want them in the mod??
- ***Behind the scenes:***
  - Create KinshayaHolyOrder: **yes**
- Set global flag *"kinshayaHolyOrder_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`kinshayaHolyOrder_started`, `set_any_major_manually`

## Option 22 of 43: Kriosians and Valtese.

Button text key: `sth_setup.6.kri`

**Tooltip:** *The vast Kriosian Empire was once ruled by two brothers, named Krios and Valt. Before a centuries-long war between the two worlds and subdivided the species into the Valtese and the Kriosians.* (key `sth_setup.6.kri.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"krios_dynasties_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Krios

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The vast Kriosian Empire was once ruled by two brothers, named Krios and Valt. Before a centuries-long war between the two worlds and subdivided the species into the Valtese and the Kriosians.
- ***Behind the scenes:***
  - Create Krios Dynasties: **yes**
  - Create Valtese Senate: **yes**
- Set global flag *"krios_dynasties_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`krios_dynasties_started`, `set_any_major_manually`

## Option 23 of 43: Lissepians.

Button text key: `sth_setup.6.lis`

**Tooltip:** *Appeared frequently in DS9 often getting in between the Cardassians and Maquis.* (key `sth_setup.6.lis.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"lissepian_parliaments_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Lissepia

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Appeared frequently in DS9 often getting in between the Cardassians and Maquis.
- ***Behind the scenes:***
  - Create Lissepian Parliaments: **yes**
- Set global flag *"lissepian_parliaments_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`lissepian_parliaments_started`, `set_any_major_manually`

## Option 24 of 43: Lurians.

Button text key: `sth_setup.6.lur`

**Tooltip:** *Who mourns for Morn? Answer, us of course!* (key `sth_setup.6.lur.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"lurian_principality_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Luria

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Who mourns for Morn? Answer, us of course!
- ***Behind the scenes:***
  - Create Lurian Principality: **yes**
- Set global flag *"lurian_principality_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`lurian_principality_started`, `set_any_major_manually`

## Option 25 of 43: Lyran Star Empire.

Button text key: `sth_setup.6.lyr`

**Tooltip:** *Appearing in the game 'Starfleet Command' The Lyran Star Empire is the name of the official state of the Lyran species. Not much is known about it except that it is somewhat feudal.* (key `sth_setup.6.lyr.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"lyran_star_empire_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Lyra

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Appearing in the game 'Starfleet Command' The Lyran Star Empire is the name of the official state of the Lyran species. Not much is known about it except that it is somewhat feudal.
- ***Behind the scenes:***
  - Create Lyran Star Empire: **yes**
- Set global flag *"lyran_star_empire_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`lyran_star_empire_started`, `set_any_major_manually`

## Option 26 of 43: Hydran Kingdom

Button text key: `sth_setup.6.hydr`

**Tooltip:** *Species that appeared in Star Trek Fleet Command as the enemy of the Lyrans.* (key `sth_setup.6.hydr.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"hydran_kingdom_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Hydra

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Species that appeared in Star Trek Fleet Command as the enemy of the Lyrans.
- ***Behind the scenes:***
  - Create Hydran Kingdom: **yes**
- Set global flag *"hydran_kingdom_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`hydran_kingdom_started`, `set_any_major_manually`

## Option 27 of 43: Medusans.

Button text key: `sth_setup.6.med`

**Tooltip:** *Non corporeal race that appeared in early TOS and more recently in ST Prodigy with the young Medusan named Zero.* (key `sth_setup.6.med.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"medusan_corporium_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Medusa

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Non corporeal race that appeared in early TOS and more recently in ST Prodigy with the young Medusan named Zero.
- ***Behind the scenes:***
  - Create Medusan Corporium: **yes**
- Set global flag *"medusan_corporium_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`medusan_corporium_started`, `set_any_major_manually`

## Option 28 of 43: Morali States.

Button text key: `sth_setup.6.mor`

**Tooltip:** *Exploited and potentially hunted by the Orions, this former power is rebuilding. Expanded by the mod after appearing in FASA.* (key `sth_setup.6.mor.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"morali_states_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Morales

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Exploited and potentially hunted by the Orions, this former power is rebuilding. Expanded by the mod after appearing in FASA.
- ***Behind the scenes:***
  - Create Morali States: **yes**
- Set global flag *"morali_states_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`morali_states_started`, `set_any_major_manually`

## Option 29 of 43: Nausicaan.

Button text key: `sth_setup.6.nau`

**Tooltip:** *Strong, powerful and bad tempered species, within minimal government, who prefer working as pirates hunting in the Alpha Quadrant.* (key `sth_setup.6.nau.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"nausicaan_tribes_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Nausicaa

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Strong, powerful and bad tempered species, within minimal government, who prefer working as pirates hunting in the Alpha Quadrant.
- ***Behind the scenes:***
  - Create Nausicaan Tribes: **yes**
- Set global flag *"nausicaan_tribes_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`nausicaan_tribes_started`, `set_any_major_manually`

## Option 30 of 43: Orion Free States.

Button text key: `sth_setup.6.ori`

**Tooltip:** *One of the older races in the quadrant, the Orions have known to be involved in the shader side of the galaxy.* (key `sth_setup.6.ori.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"orion_free_states_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Orion

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** One of the older races in the quadrant, the Orions have known to be involved in the shader side of the galaxy.
- ***Behind the scenes:***
  - Create Orion Free States: **yes**
- Set global flag *"orion_free_states_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`orion_free_states_started`, `set_any_major_manually`

## Option 31 of 43: Pakleds.

Button text key: `sth_setup.6.pak`

**Tooltip:** *Make us strong!* (key `sth_setup.6.pak.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"pakled_big_clans_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Pakled

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Make us strong!
- ***Behind the scenes:***
  - Create Pakled Big Clans: **yes**
- Set global flag *"pakled_big_clans_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`pakled_big_clans_started`, `set_any_major_manually`

## Option 32 of 43: Son'a Command.

Button text key: `sth_setup.6.so`

**Tooltip:** *Playing a significant part in ST Insurrection as well as playing a vital part in the Dominion War.* (key `sth_setup.6.so.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"sona_command_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Sona Prime

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Playing a significant part in ST Insurrection as well as playing a vital part in the Dominion War.
- ***Behind the scenes:***
  - Create Sona Command: **yes**
- Set global flag *"sona_command_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`set_any_major_manually`, `sona_command_started`

## Option 33 of 43: Saurians.

Button text key: `sth_setup.6.sau`

**Tooltip:** *The Saurians are a reptilian humanoid species affiliated with the Federation.* (key `sth_setup.6.sau.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"saurian_league_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Sauria

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The Saurians are a reptilian humanoid species affiliated with the Federation.
- ***Behind the scenes:***
  - Create Saurian League: **yes**
- Set global flag *"saurian_league_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`saurian_league_started`, `set_any_major_manually`

## Option 34 of 43: Sheliak Corporate.

Button text key: `sth_setup.6.she`

**Tooltip:** *The Sheliak Corporate is the official governing body of the Sheliak having been involved in a brief conflict with the United Federation of Planets. Eventually, the conflict was resolved with the signing of the Treaty of Armens.* (key `sth_setup.6.she.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"sheliak_corporate_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Shelia

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The Sheliak Corporate is the official governing body of the Sheliak having been involved in a brief conflict with the United Federation of Planets. Eventually, the conflict was resolved with the signing of the Treaty of Armens.
- ***Behind the scenes:***
  - Create Sheliak Corporate: **yes**
- Set global flag *"sheliak_corporate_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`set_any_major_manually`, `sheliak_corporate_started`

## Option 35 of 43: Talarian Republic.

Button text key: `sth_setup.6.tal`

**Tooltip:** *The Talarian Republic is the sovereign nation of the Talarians. Its capital planet is the Talarian homeworld in the Alpha Quadrant.* (key `sth_setup.6.tal.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"talarian_republic_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Talar

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The Talarian Republic is the sovereign nation of the Talarians. Its capital planet is the Talarian homeworld in the Alpha Quadrant.
- ***Behind the scenes:***
  - Create Talarian Republic: **yes**
- Set global flag *"talarian_republic_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`set_any_major_manually`, `talarian_republic_started`

## Option 36 of 43: The Children of Tama.

Button text key: `sth_setup.6.tam`

**Tooltip:** *STNH and Dathon at El-Adrel.* (key `sth_setup.6.tam.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"tamarian_unity_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Sigma Tama Iv

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** STNH and Dathon at El-Adrel.
- ***Behind the scenes:***
  - Create Tamarian Unity: **yes**
- Set global flag *"tamarian_unity_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`set_any_major_manually`, `tamarian_unity_started`

## Option 37 of 43: Tholian Assembly.

Button text key: `sth_setup.6.tho`

**Tooltip:** *Silicoid species that have appeared across ST history made famous for their webs, silk and love of the heat.* (key `sth_setup.6.tho.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"tholian_assembly_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Tholia Prime

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Silicoid species that have appeared across ST history made famous for their webs, silk and love of the heat.
- ***Behind the scenes:***
  - Create Tholian Assembly: **yes**
- Set global flag *"tholian_assembly_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`set_any_major_manually`, `tholian_assembly_started`

## Option 38 of 43: Tiburons.

Button text key: `sth_setup.6.tib`

**Tooltip:** *Background race that have appeared across Trek and in particular in DS9.* (key `sth_setup.6.tib.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"tiburon_alliance_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Talar

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Background race that have appeared across Trek and in particular in DS9.
- ***Behind the scenes:***
  - Create Tiburon Alliance: **yes**
- Set global flag *"tiburon_alliance_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`set_any_major_manually`, `tiburon_alliance_started`

## Option 39 of 43: Tzenkethi Coalition.

Button text key: `sth_setup.6.tze`

**Tooltip:** *The Tzenkethi Coalition is a state located in Alpha Quadrant near the Cardassian Union and Ferengi Alliance. Mentioned in DS9 and expanded upon in the novels.* (key `sth_setup.6.tze.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"tzenkethi_coalition_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Ab Tzenketh

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The Tzenkethi Coalition is a state located in Alpha Quadrant near the Cardassian Union and Ferengi Alliance. Mentioned in DS9 and expanded upon in the novels.
- ***Behind the scenes:***
  - Create Tzenkethi Coalition: **yes**
- Set global flag *"tzenkethi_coalition_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`set_any_major_manually`, `tzenkethi_coalition_started`

## Option 40 of 43: Valerian Freeholds.

Button text key: `sth_setup.6.val`

**Tooltip:** *Another species added in DS9 working with the Cardassians during their occupation of Bajor.* (key `sth_setup.6.val.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"valerian_freeholds_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Valeria

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Another species added in DS9 working with the Cardassians during their occupation of Bajor.
- ***Behind the scenes:***
  - Create Valerian Freeholds: **yes**
- Set global flag *"valerian_freeholds_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`set_any_major_manually`, `valerian_freeholds_started`

## Option 41 of 43: Xepolite Guilds.

Button text key: `sth_setup.6.xep`

**Tooltip:** *The Xepolite Guilds have a unique governmental structure. They appear in DS9 and are known for their illicit dealings with the Cardassians.* (key `sth_setup.6.xep.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"xepolite_guilds_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Xepolite

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The Xepolite Guilds have a unique governmental structure. They appear in DS9 and are known for their illicit dealings with the Cardassians.
- ***Behind the scenes:***
  - Create Xepolite Guilds: **yes**
- Set global flag *"xepolite_guilds_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`set_any_major_manually`, `xepolite_guilds_started`

## Option 42 of 43: Yridians.

Button text key: `sth_setup.6.yri`

**Tooltip:** *The Yridians are intergalactic information brokers and smugglers, often considered devious and untrustworthy by other races.* (key `sth_setup.6.yri.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"yridian_league_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Yridia

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The Yridians are intergalactic information brokers and smugglers, often considered devious and untrustworthy by other races.
- ***Behind the scenes:***
  - Create Yridian League: **yes**
- Set global flag *"yridian_league_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`set_any_major_manually`, `yridian_league_started`

## Option 43 of 43: Zakdorn Alliance.

Button text key: `sth_setup.6.zak`

**Tooltip:** *The Zakdorn are a sentient, humanoid species who appeared in TNG. Known for their strategic minds.* (key `sth_setup.6.zak.tooltip`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"zakdorn_alliance_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Zakdorn

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The Zakdorn are a sentient, humanoid species who appeared in TNG. Known for their strategic minds.
- ***Behind the scenes:***
  - Create Zakdorn Alliance: **yes**
- Set global flag *"zakdorn_alliance_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`set_any_major_manually`, `zakdorn_alliance_started`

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

- [Manually add Majors](https://www.stnewhorizons.org/ai/events/sth_setup.5.md) (`sth_setup.5`) - via option 2 "Add Alpha & Beta Empires."

## Triggers (1)

Events this event fires:

- [Manually add Majors](https://www.stnewhorizons.org/ai/events/sth_setup.5.md) (`sth_setup.5`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [Manually add Majors](https://www.stnewhorizons.org/ai/events/sth_setup.5.md) (`sth_setup.5`)
- depth 4: [Empires of the Alpha and Beta Quadrants](https://www.stnewhorizons.org/ai/events/sth_setup.6.md) (`sth_setup.6`) <- **this event**

## Flags set by this event

`acamarian_sovereignty_started`, `antedian_shoals_started`, `anticans_selay_started`, `aurelian_parliaments_started`, `bajoran_republic_started`, `benzarbolas_started`, `betazoid_houses_started`, `breen_confederacy_started`, `bynar_domains_started`, `caitian_union_started`, `chelarian_sovereignty_started`, `cheronite_nation_started`, `deltan_union_started`, `federation_founders_started`, `fixPortrait`, `flaxian_hegemony_started`, `gorn_empire_started`, `husnock_ascendency_started`, `hydran_kingdom_started`, `kessok_heliolatry_started`, `kinshayaHolyOrder_started`, `krios_dynasties_started`, `kzinti_empire_started`, `lissepian_parliaments_started`, `lurian_principality_started`, `lyran_star_empire_started`, `medusan_corporium_started`, `morali_states_started`, `nausicaan_tribes_started`, `orion_free_states_started`, `pakled_big_clans_started`, `q_start_dummy`, `saurian_league_started`, `set_any_major_manually`, `sheliak_corporate_started`, `sona_command_started`, `talarian_republic_started`, `tamarian_unity_started`, `the_q`, `tholian_assembly_started`, `tiburon_alliance_started`, `tzenkethi_coalition_started`, `valerian_freeholds_started`, `xepolite_guilds_started`, `yridian_league_started`, `zakdorn_alliance_started`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
