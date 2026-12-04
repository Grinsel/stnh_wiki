# Prodigy

- **Type:** Event
- **ID:** `STH_prodigy.127`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.127](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.127)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** Prodigy (text key `STH_prodigy.127.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `root`
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description

Greetings all, I am \[tempLeader\] and I wanted to thank you for your efforts in resolving the Protostar crisis and time to reward these young leaders with a pace amongst our ranks.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 10000`
      - Leader flag *"kathrynJaneway"* is set
  - Remember this as target *"tempLeader"*
- **Create a new species:**
  - Class: Humanoid
  - Name: Mellanoid Slime Worm
  - Portrait:
  - **Traits:**
    - Trait: Extremely Adaptive
    - Trait: Very Strong
  - **Effect:**
    - Remember this globally as target *"mellanoidSpecies"*
- **Random Galaxy Species:**
  - **Where:**
    - Species class is **Humanoid**
  - Remember this as target *"vau_nakatSpecies"*

## Options (7)

1. Recruit Dal.
2. Recruit Gwyndala.
3. Recruit Rok-Tahk.
4. Recruit Jankom Pog.
5. Recruit Zero.
6. Recruit Murf.
7. Continue

## Option 1 of 7: Recruit Dal.

Button text key: `STH_prodigy.127.a`

### Shows if

The option is only shown if:

- **Not:** Country flag *"prodigy_dal_recruited"* is set

### Effects

- Set country flag *"prodigy_dal_recruited"*
- Trigger event [STH_prodigy.127](https://www.stnewhorizons.org/ai/events/STH_prodigy.127.md)
- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Dal R'El
  - Gender: Male
  - +17 Set Age
  - +1 Skill
  - Randomize Traits: **no**
  - Custom Description: Dal was created as a Human Augment hybrid by the protégés of geneticist Dr. Arik Soong through artificial hybrid speciation and served as the defacto leader of the Protostar crew.
  - **Traits:**
    - Trait: Wizkid
    - Trait: Squadron Leader
    - Trait: Genetically Augmented
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"dalrel"*
    - Change Leader Portrait: CharDal 2
    - Set leader flag *"fixPortrait"*
    - Change Background Job: Starfleet Recruit

### Triggers events

- [Prodigy](https://www.stnewhorizons.org/ai/events/STH_prodigy.127.md) (`STH_prodigy.127`)

### Flags set

`dalrel`, `fixPortrait`, `prodigy_dal_recruited`

## Option 2 of 7: Recruit Gwyndala.

Button text key: `STH_prodigy.127.b`

### Shows if

The option is only shown if:

- **Not:** Country flag *"prodigy_gwyndala_recruited"* is set

### Effects

- Set country flag *"prodigy_gwyndala_recruited"*
- Trigger event [STH_prodigy.127](https://www.stnewhorizons.org/ai/events/STH_prodigy.127.md)
- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:Vau NakatSpecies
  - Name: Gwyndala
  - Gender: Female
  - +17 Set Age
  - +1 Skill
  - Randomize Traits: **no**
  - Background Planet: Event Target:Planet Solum
  - Custom Description: Gwyndala, more commonly called Gwyn, later christened the Unifier was the artificially created daughter of the Diviner, who turned her back on the Order to align with the crew of the Protostar.
  - **Traits:**
    - Trait: Logician
    - Trait: Resilient
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"gwyndala"*
    - Change Background Job: Starfleet Recruit
    - Change Leader Portrait: CharGwyndala

### Triggers events

- [Prodigy](https://www.stnewhorizons.org/ai/events/STH_prodigy.127.md) (`STH_prodigy.127`)

### Flags set

`gwyndala`, `prodigy_gwyndala_recruited`

## Option 3 of 7: Recruit Rok-Tahk.

Button text key: `STH_prodigy.127.c`

### Shows if

The option is only shown if:

- **Not:** Country flag *"prodigy_rok_tok_recruited"* is set

### Effects

- Set country flag *"prodigy_rok_tok_recruited"*
- Trigger event [STH_prodigy.127](https://www.stnewhorizons.org/ai/events/STH_prodigy.127.md)
- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:BrikarianSpecies
  - Name: Rok-Tahk
  - Gender: Female
  - +8 Set Age
  - +1 Skill
  - Randomize Traits: **no**
  - Background Planet: Event Target:Planet Brikar
  - Custom Description: More than just the Monster that many thought she was, Rok has a brilliant scientific mind and a fiercely loyal friend and member of the Protostar's crew.
  - **Traits:**
    - Trait: Expertise: Biology
    - Trait: Expertise: New Worlds
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"roktahk"*
    - Change Leader Portrait: CharRokTok 2
    - Set leader flag *"fixPortrait"*
    - Change Background Job: Starfleet Recruit

### Triggers events

- [Prodigy](https://www.stnewhorizons.org/ai/events/STH_prodigy.127.md) (`STH_prodigy.127`)

### Flags set

`fixPortrait`, `prodigy_rok_tok_recruited`, `roktahk`

## Option 4 of 7: Recruit Jankom Pog.

Button text key: `STH_prodigy.127.d`

### Shows if

The option is only shown if:

- **Not:** Country flag *"prodigy_jankom_recruited"* is set

### Effects

- Set country flag *"prodigy_jankom_recruited"*
- Trigger event [STH_prodigy.127](https://www.stnewhorizons.org/ai/events/STH_prodigy.127.md)
- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:TellariteSpecies
  - Name: Jankom Pog
  - Gender: Male
  - +16 Set Age
  - +1 Skill
  - Randomize Traits: **no**
  - Background Planet: Event Target:TellarPlanet
  - Custom Description: Born on Tellar Prime before the Federation was formed and part of a sleeper ship destined for the Delta Quadrant, Jankom's sacrifice set him on a course with the crew of the Protostar.
  - **Traits:**
    - Trait: Engineer
    - Trait: Aggressive
    - Trait: Cybernetically Enhanced
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"jankompog"*
    - Change Background Job: Starfleet Recruit

### Triggers events

- [Prodigy](https://www.stnewhorizons.org/ai/events/STH_prodigy.127.md) (`STH_prodigy.127`)

### Flags set

`jankompog`, `prodigy_jankom_recruited`

## Option 5 of 7: Recruit Zero.

Button text key: `STH_prodigy.127.e`

### Shows if

The option is only shown if:

- **Not:** Country flag *"prodigy_zero_recruited"* is set

### Effects

- Set country flag *"prodigy_zero_recruited"*
- Trigger event [STH_prodigy.127](https://www.stnewhorizons.org/ai/events/STH_prodigy.127.md)
- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:MedusanSpecies
  - Name: Zero
  - +70 Set Age
  - +1 Skill
  - Randomize Traits: **no**
  - Background Planet: Event Target:PlanetVisalayan
  - Custom Description: Zero was a Medusan who lived during the late 24th century after being captured by Kazon Raiders they escaped with the help of the Protostar's crew.
  - **Traits:**
    - Trait: Expertise: Computing
    - Trait: Doctor
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"zero"*
    - Change Leader Portrait: CharZero
    - Change Background Job: Starfleet Recruit

### Triggers events

- [Prodigy](https://www.stnewhorizons.org/ai/events/STH_prodigy.127.md) (`STH_prodigy.127`)

### Flags set

`prodigy_zero_recruited`, `zero`

## Option 6 of 7: Recruit Murf.

Button text key: `STH_prodigy.127.f`

### Shows if

The option is only shown if:

- **Not:** Country flag *"prodigy_murf_recruited"* is set

### Effects

- Set country flag *"prodigy_murf_recruited"*
- Trigger event [STH_prodigy.127](https://www.stnewhorizons.org/ai/events/STH_prodigy.127.md)
- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:MellanoidSpecies
  - Name: Murf
  - Gender: Male
  - +5 Set Age
  - +1 Skill
  - Randomize Traits: **no**
  - Custom Description: Murf was a Mellanoid slime worm who joined the crew of the Protostar and quickly became a vital tactical officer and beloved member of the crew.
  - **Traits:**
    - Trait: Security Officer
    - Trait: Army Logistician
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"murf"*
    - Change Leader Portrait: CharMurf
    - Change Background Job: Starfleet Recruit

### Triggers events

- [Prodigy](https://www.stnewhorizons.org/ai/events/STH_prodigy.127.md) (`STH_prodigy.127`)

### Flags set

`murf`, `prodigy_murf_recruited`

## Option 7 of 7: Continue

Button text key: `CONTINUE`

## Triggered By (2)

Events that fire this event:

- [`STH_prodigy.120`](https://www.stnewhorizons.org/ai/events/STH_prodigy.120.md) - via its own effects (not a specific option)
- [Prodigy](https://www.stnewhorizons.org/ai/events/STH_prodigy.127.md) (`STH_prodigy.127`) - via option 1 "Recruit Dal.", option 2 "Recruit Gwyndala.", option 3 "Recruit Rok-Tahk.", option 4 "Recruit Jankom Pog.", option 5 "Recruit Zero.", option 6 "Recruit Murf."

## Triggers (1)

Events this event fires:

- [Prodigy](https://www.stnewhorizons.org/ai/events/STH_prodigy.127.md) (`STH_prodigy.127`) - from option 1, option 2, option 3, option 4, option 5, option 6

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [Harsh Words from Solum](https://www.stnewhorizons.org/ai/events/STH_prodigy.123.md) (`STH_prodigy.123`)
- depth 3: [`STH_prodigy.120`](https://www.stnewhorizons.org/ai/events/STH_prodigy.120.md)
- depth 4: [Prodigy](https://www.stnewhorizons.org/ai/events/STH_prodigy.127.md) (`STH_prodigy.127`) <- **this event**

## Flags set by this event

`dalrel`, `fixPortrait`, `gwyndala`, `jankompog`, `murf`, `prodigy_dal_recruited`, `prodigy_gwyndala_recruited`, `prodigy_jankom_recruited`, `prodigy_murf_recruited`, `prodigy_rok_tok_recruited`, `prodigy_zero_recruited`, `roktahk`, `zero`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
