# Empires of the Delta Quadrant

- **Type:** Event
- **ID:** `sth_setup.8`
- **Listed in:** [Events > sth_setup](https://www.stnewhorizons.org/ai/events/groups/sth-setup.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_setup&selectedEvent=sth_setup.8](https://www.stnewhorizons.org/events.html?namespace=sth_setup&selectedEvent=sth_setup.8)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_setup` (faction: generic, category: misc, 7 events)
- **Title:** Empires of the Delta Quadrant (text key `sth_setup.8.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `q_room` ([image](https://www.stnewhorizons.org/pictures/q_room.webp))
- **Source file:** `STH_start_setup.txt`

## Description

Please select which empires from the Delta Quadrant that you would like to manually add to the playthrough. Remember that the Major powers are automatically included in each map.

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

## Options (21)

1. Return to previous screen.
2. Banea.
3. B'omar Sovereignty.
4. Brunali.
5. Cravic and Pralor.
6. Devore Imperium.
7. El-Aurians.
8. Haakonians and Talaxians.
9. Hazari.
10. Kazon and Trabe.
11. Kobali.
12. Kraylor.
13. Nygeans
14. Lyridians.
15. Malon.
16. Moneans.
17. Norcadian.
18. Turei.
19. Vidiian Sodality.
20. Zahl.
21. Vau N'Akat.

## Option 1 of 21: Return to previous screen.

Button text key: `sth_setup.1.d`

### Effects

- Custom Gui: STH Green Option
- Trigger event [sth_setup.5](https://www.stnewhorizons.org/ai/events/sth_setup.5.md)

### Triggers events

- [Manually add Majors](https://www.stnewhorizons.org/ai/events/sth_setup.5.md) (`sth_setup.5`)

## Option 2 of 21: Banea.

Button text key: `sth_setup.8.ban`

**Tooltip:** *The Banea are a feathered humanoid species native to Banea seen in Voyager.* (key `sth_setup.8.ban.response`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"united_congress_of_banea_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Banea

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The Banea are a feathered humanoid species native to Banea seen in Voyager.
- ***Behind the scenes:***
  - Create United Congress Of Banea: **yes**
- Set global flag *"united_congress_of_banea_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`set_any_major_manually`, `united_congress_of_banea_started`

## Option 3 of 21: B'omar Sovereignty.

Button text key: `sth_setup.8.bom`

### Requires

The option can only be picked if:

- **Not:** Global flag *"bomar_sovereignty_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Bomar

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** A difficult species to get along with forcing Voyager to agree to strict rules to cross their space.
- ***Behind the scenes:***
  - Create Bomar Sovereignty: **yes**
- Set global flag *"bomar_sovereignty_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`bomar_sovereignty_started`, `set_any_major_manually`

## Option 4 of 21: Brunali.

Button text key: `sth_setup.8.bru`

**Tooltip:** *The species in which Icheb belonged, before they cast him to the Borg.* (key `sth_setup.8.bru.response`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"brunali_empire_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Brunal

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The species in which Icheb belonged, before they cast him to the Borg.
- ***Behind the scenes:***
  - Create Brunali Empire: **yes**
- Set global flag *"brunali_empire_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`brunali_empire_started`, `set_any_major_manually`

## Option 5 of 21: Cravic and Pralor.

Button text key: `sth_setup.8.cp`

**Tooltip:** *Waring machine races from Voyager, who destroyed their creators and continuned their war.* (key `sth_setup.8.cp.response`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"cravic_pralor_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Cravica

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Waring machine races from Voyager, who destroyed their creators and continuned their war.
- ***Behind the scenes:***
  - Create Cravic Imperative: **yes**
  - Create Pralor Auxiliary: **yes**
- Set global flag *"cravic_pralor_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`cravic_pralor_started`, `set_any_major_manually`

## Option 6 of 21: Devore Imperium.

Button text key: `sth_setup.8.dev`

**Tooltip:** *The Devore Imperium is the authoritarian government of the Devore in the Delta Quadrant. As of 2376, they controlled eleven star systems across three sectors. (VOY: 'Dragon's Teeth')* (key `sth_setup.8.dev.response`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"devorian_solidarity_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Devore

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The Devore Imperium is the authoritarian government of the Devore in the Delta Quadrant. As of 2376, they controlled eleven star systems across three sectors. (VOY: 'Dragon's Teeth')
- ***Behind the scenes:***
  - Create Devorian Solidarity: **yes**
- Set global flag *"devorian_solidarity_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`devorian_solidarity_started`, `set_any_major_manually`

## Option 7 of 21: El-Aurians.

Button text key: `sth_setup.8.el`

**Tooltip:** *Made famous by Guinan, little is known about their society pre-Borg. Their future is undecided in STNH.* (key `sth_setup.8.el.response`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"elaurian_auditorium_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Elauria

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Made famous by Guinan, little is known about their society pre-Borg. Their future is undecided in STNH.
- ***Behind the scenes:***
  - Create Elaurian Auditorium: **yes**
- Set global flag *"elaurian_auditorium_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`elaurian_auditorium_started`, `set_any_major_manually`

## Option 8 of 21: Haakonians and Talaxians.

Button text key: `sth_setup.8.hat`

**Tooltip:** *Locked in a brutal war and occupation that is hidden by the charismatic outward appearance of the Talaxians.* (key `sth_setup.8.hat.response`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"haakonian_talaxians_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Haakon

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Locked in a brutal war and occupation that is hidden by the charismatic outward appearance of the Talaxians.
- ***Behind the scenes:***
  - Create Haakonian Order: **yes**
  - Create Talaxian Empire: **yes**
- Set global flag *"haakonian_talaxians_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`haakonian_talaxians_started`, `set_any_major_manually`

## Option 9 of 21: Hazari.

Button text key: `sth_setup.8.haz`

**Tooltip:** *Reptillian species known for their mercenary behaviour.* (key `sth_setup.8.haz.response`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"hazari_tuatara_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Hazar

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Reptillian species known for their mercenary behaviour.
- ***Behind the scenes:***
  - Create Hazari Tuatara: **yes**
- Set global flag *"hazari_tuatara_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`hazari_tuatara_started`, `set_any_major_manually`

## Option 10 of 21: Kazon and Trabe.

Button text key: `sth_setup.8.kt`

**Tooltip:** *The Kazon were first seen in the 1st episode of Voyager and their history with the Trabe was expanded on in season 2.* (key `sth_setup.8.kt.response`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"jazon_trabe_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Kazon

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The Kazon were first seen in the 1st episode of Voyager and their history with the Trabe was expanded on in season 2.
- ***Behind the scenes:***
  - Create Kazon Sects: **yes**
  - Create Trabe Alliance: **yes**
- Set global flag *"jazon_trabe_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`jazon_trabe_started`, `set_any_major_manually`

## Option 11 of 21: Kobali.

Button text key: `sth_setup.8.kob`

**Tooltip:** *A unique species that added to their population by reanimating the deceased corpses of other species, altering their DNA to transform them into fellow Kobali.* (key `sth_setup.8.kob.response`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"kobali_republic_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Kobali

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** A unique species that added to their population by reanimating the deceased corpses of other species, altering their DNA to transform them into fellow Kobali.
- ***Behind the scenes:***
  - Create Kobali Republic: **yes**
- Set global flag *"kobali_republic_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`kobali_republic_started`, `set_any_major_manually`

## Option 12 of 21: Kraylor.

Button text key: `sth_setup.8.kra`

**Tooltip:** *The Kraylor are a humanoid species indigenous to the Delta Quadrant. One distinguishing characteristic is their gill-like structures that extends from the bottom of their ears down the ridge of their jaws.* (key `sth_setup.8.kra.response`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"kraylor_republic_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Kraylora

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The Kraylor are a humanoid species indigenous to the Delta Quadrant. One distinguishing characteristic is their gill-like structures that extends from the bottom of their ears down the ridge of their jaws.
- ***Behind the scenes:***
  - Create Kraylor Republic: **yes**
- Set global flag *"kraylor_republic_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`kraylor_republic_started`, `set_any_major_manually`

## Option 13 of 21: Nygeans

Button text key: `sth_setup.8.nyg`

**Tooltip:** *The Nygeans are a humanoid Delta Quadrant species from Nygea, known for their harsh legal code, prison transport networks, and firm control over the sector around Benkar.* (key `sth_setup.8.nyg.response`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"nygean_sector_authority_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Nygea

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The Nygeans are a humanoid Delta Quadrant species from Nygea, known for their harsh legal code, prison transport networks, and firm control over the sector around Benkar.
- ***Behind the scenes:***
  - Create Nygean Sector Authority: **yes**
- Set global flag *"nygean_sector_authority_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`nygean_sector_authority_started`, `set_any_major_manually`

## Option 14 of 21: Lyridians.

Button text key: `sth_setup.8.ly`

**Tooltip:** *Very little is known about the Lyridians, in this mod we have combined the species with Jaylah's from Star Trek Beyond.* (key `sth_setup.8.ly.response`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"lyridian_diaspora_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Lyridia

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Very little is known about the Lyridians, in this mod we have combined the species with Jaylah's from Star Trek Beyond.
- ***Behind the scenes:***
  - Create Lyridian Diaspora: **yes**
- Set global flag *"lyridian_diaspora_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`lyridian_diaspora_started`, `set_any_major_manually`

## Option 15 of 21: Malon.

Button text key: `sth_setup.8.ma`

**Tooltip:** *Very literal garbage people, prepared to dump their waste on others to keep their society clean.* (key `sth_setup.8.ma.response`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"malon_sanctity_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Malon Prime

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Very literal garbage people, prepared to dump their waste on others to keep their society clean.
- ***Behind the scenes:***
  - Create Malon Sanctity: **yes**
- Set global flag *"malon_sanctity_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`malon_sanctity_started`, `set_any_major_manually`

## Option 16 of 21: Moneans.

Button text key: `sth_setup.8.mo`

**Tooltip:** *Aquatic species living within the oceans of an artificially created water world.* (key `sth_setup.8.mo.response`)

### Requires

The option can only be picked if:

- Has Aquatics: **yes**
- **Not:** Global flag *"monean_maritime_sovereignty_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Monea

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Aquatic species living within the oceans of an artificially created water world.
- ***Behind the scenes:***
  - Create Monean Maritime Sovereignty: **yes**
- Set global flag *"monean_maritime_sovereignty_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`monean_maritime_sovereignty_started`, `set_any_major_manually`

## Option 17 of 21: Norcadian.

Button text key: `sth_setup.8.nor`

**Tooltip:** *The Norcadians invented the popular, much watched, and violent martial arts sport of tsunkatse.* (key `sth_setup.8.nor.response`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"norcadian_harmony_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Norcadia Prime

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The Norcadians invented the popular, much watched, and violent martial arts sport of tsunkatse.
- ***Behind the scenes:***
  - Create Norcadian Harmony: **yes**
- Set global flag *"norcadian_harmony_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`norcadian_harmony_started`, `set_any_major_manually`

## Option 18 of 21: Turei.

Button text key: `sth_setup.8.tur`

**Tooltip:** *They are the keepers of the underspace corridors that traversed the Delta Quadrant. This underspace was once the property of the Vaadwaur.* (key `sth_setup.8.tur.response`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"turei_commonwealth_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Turei

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** They are the keepers of the underspace corridors that traversed the Delta Quadrant. This underspace was once the property of the Vaadwaur.
- ***Behind the scenes:***
  - Create Turei Commonwealth: **yes**
- Set global flag *"turei_commonwealth_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`set_any_major_manually`, `turei_commonwealth_started`

## Option 19 of 21: Vidiian Sodality.

Button text key: `sth_setup.8.vid`

**Tooltip:** *For two millennia, the entire race suffered from a disease called the Phage that ate skin and internal organs, and damaged their DNA.* (key `sth_setup.8.vid.response`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"vidiian_sodality_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Vidiia

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** For two millennia, the entire race suffered from a disease called the Phage that ate skin and internal organs, and damaged their DNA.
- ***Behind the scenes:***
  - Create Vidiian Sodality: **yes**
- Set global flag *"vidiian_sodality_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`set_any_major_manually`, `vidiian_sodality_started`

## Option 20 of 21: Zahl.

Button text key: `sth_setup.8.za`

**Tooltip:** *Appeared at the start of the Voyager 2 parter 'The Year of Hell'.* (key `sth_setup.8.za.response`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"zahl_technocracy_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Norcadia Prime

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Appeared at the start of the Voyager 2 parter 'The Year of Hell'.
- ***Behind the scenes:***
  - Create Zahl Technocracy: **yes**
- Set global flag *"zahl_technocracy_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`set_any_major_manually`, `zahl_technocracy_started`

## Option 21 of 21: Vau N'Akat.

Button text key: `sth_setup.8.vau`

**Tooltip:** *Seen in Star Trek Prodigy, we'll be expanding this species as more is revealed.* (key `sth_setup.8.vau.response`)

### Requires

The option can only be picked if:

- **Not:** Global flag *"vau_nakat_order_started"* is set

### Shows if

The option is only shown if:

- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Solum

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Seen in Star Trek Prodigy, we'll be expanding this species as more is revealed.
- ***Behind the scenes:***
  - Create Vau Nakat Order: **yes**
  - Create Diviner Mercenary Enclave Country: **yes**
- Set global flag *"vau_nakat_order_started"*
- Set global flag *"set_any_major_manually"*

### Flags set

`set_any_major_manually`, `vau_nakat_order_started`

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

- [Manually add Majors](https://www.stnewhorizons.org/ai/events/sth_setup.5.md) (`sth_setup.5`) - via option 4 "Add Delta Empires."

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
- depth 4: [Empires of the Delta Quadrant](https://www.stnewhorizons.org/ai/events/sth_setup.8.md) (`sth_setup.8`) <- **this event**

## Flags set by this event

`bomar_sovereignty_started`, `brunali_empire_started`, `cravic_pralor_started`, `devorian_solidarity_started`, `elaurian_auditorium_started`, `fixPortrait`, `haakonian_talaxians_started`, `hazari_tuatara_started`, `jazon_trabe_started`, `kobali_republic_started`, `kraylor_republic_started`, `lyridian_diaspora_started`, `malon_sanctity_started`, `monean_maritime_sovereignty_started`, `norcadian_harmony_started`, `nygean_sector_authority_started`, `q_start_dummy`, `set_any_major_manually`, `the_q`, `turei_commonwealth_started`, `united_congress_of_banea_started`, `vau_nakat_order_started`, `vidiian_sodality_started`, `zahl_technocracy_started`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
