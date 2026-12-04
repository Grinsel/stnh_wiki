# The revolution ends

- **Type:** Event
- **ID:** `STH_synthetics.55`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.55](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.55)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** The revolution ends (text key `STH_synthetics.55.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_coppeliusPlanet3` ([image](https://www.stnewhorizons.org/pictures/coppeliusPlanet3.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The council appear to have had a change of heart, energy reading from the transmitter have lowered and it appears that the androids have abandoned their plans to end organic life. A full scale war has been averted for now. The crew of La Sirena have have completed their mission and avoided an all out war.

**Condition** (this text is used if):

- Country flag *"coppelius_council_angry"* is set

## Description variant 2 of 3

The council appear to have had a change their mind and the energy reading from the transmitter have lowered. A full scale war has been averted for now. The crew of La Sirena have have completed their mission and avoided an all out war.

**Condition** (this text is used if):

- Country flag *"coppelius_council_calm"* is set

## Description variant 3 of 3

It appears that the majority of Androids did not want to continue the fight and calmer, more rational minds have won the day. The transmitter has been deactivated and there is no sign of the ancient machines, The crew of La Sirena can relax knowing it is a job well done.

**Condition** (this text is used if):

- Country flag *"coppelius_council_pleased"* is set

## Trigger Conditions

The event can only fire if:

- Country flag *"synthetic_revolution_country"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"fallen_empire_synth_invasion_peace"*

## Options (4)

1. Recommend the Council stays as is.
2. Suggest the expansion of the Council.
3. Suggest the expansion of the Council.
4. Offer a place in the Federation.

## Option 1 of 4: Recommend the Council stays as is.

Button text key: `STH_synthetics.55.a`

### Effects

- Trigger event [STH_synthetics.103](https://www.stnewhorizons.org/ai/events/STH_synthetics.103.md) after 14 days (random delay up to 3 days)
- Set country flag *"coppelius_council_angry_ignores"* (500 days)

### Triggers events

- [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.103.md) (`STH_synthetics.103`)

### Flags set

`coppelius_council_angry_ignores`

## Option 2 of 4: Suggest the expansion of the Council.

Button text key: `STH_synthetics.55.b`

### Shows if

The option is only shown if:

- Country flag *"coppelius_council_angry"* is set

### Effects

- Trigger event [STH_synthetics.103](https://www.stnewhorizons.org/ai/events/STH_synthetics.103.md) after 14 days (random delay up to 3 days)
- **Pick a random system:**
  - **Where:**
    - Star flag *"android_homeworld"* is set
  - Remember this globally as target *"coppelius_system"*
  - **Create Starbase:**
    - Size: Starbase (Level IV)
    - Owner: Event Target:Coppelius Council
    - Module: Shipyard
- **Pick a random country:**
  - **Where:**
    - Country flag *"coppelius_council"* is set
  - Set Graphical Culture: Generic 01
  - **Depending on:**
    - Trigger: Has Country Flag
    - **Stone Age:**
      - Remove country flag *"stone_age"*
      - **The root scope -> The owner:**
        - Set country flag *"uplifted_stone"*
    - **Bronze Age:**
      - Remove country flag *"bronze_age"*
      - **The root scope -> The owner:**
        - Set country flag *"uplifted_bronze"*
    - **Iron Age:**
      - Remove country flag *"iron_age"*
      - **If the following is true:**
        - Country flag *"was_bronze"* is set
      - **Then do:**
        - **The root scope -> The owner:**
          - Set country flag *"uplifted_bronze"*
    - **Late Medieval Age:**
      - Remove country flag *"late_medieval_age"*
    - **Renaissance Age:**
      - Remove country flag *"renaissance_age"*
    - **Steam Age:**
      - Remove country flag *"steam_age"*
    - **Industrial Age:**
      - Remove country flag *"industrial_age"*
    - **Machine Age:**
      - Remove country flag *"machine_age"*
    - **Atomic Age:**
      - Remove country flag *"atomic_age"*
    - **Early Space Age:**
      - Remove country flag *"early_space_age"*
    - **Warp-capable Age:**
      - Remove country flag *"warpcapable_age"*
  - Stnh Achieve Ftl Effect: **yes**
  - Apply opinion modifier *"opinion_abandoned_insult"* towards The root scope -> The owner
  - **Add Trust:**
    - `amount = -100`
    - Who: Root.Owner
  - Set Country Type: Fail text
  - Set country flag *"sth_medium_country"*
  - **Pick a random owned ship:**
    - **Where:**
      - Ship size is **Primitive Space Station**
    - **The fleet:**
      - Destroy Fleet: THIS
  - Rename to **"The Android Coppelius Council"**
  - **For every owned planet:**
    - Demolish: **Primitive Dwellings**
    - Demolish: **Stone Palaces**
    - Demolish: **Primitive Farms**
    - Demolish: **Basic Factories**
    - Demolish: **Regional Capitals**
    - Demolish: **Urban Dwellings**
    - Add district: **City**
    - Add district: **Agricultural District**
    - Add district: **Industrial District**
    - Add district: **Commercial District**
    - Build: **Administration Complex**
- **Pick a random system:**
  - **Where:**
    - Star flag *"android_homeworld"* is set
  - **The star system:**
    - **If the following is true:**
      - **Starbase:**
        - **The owner:**
          - Is the same as The root scope
    - **Then do:**
      - **Starbase:**
        - Transfer ownership to: Target "coppelius council"
    - **Every System Planet:**
      - **Where:**
        - The owner exists
        - **The owner:**
          - Is the same as The root scope
      - Transfer ownership to: Target "coppelius council"

### Triggers events

- [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.103.md) (`STH_synthetics.103`)

### Flags set

`sth_medium_country`, `uplifted_bronze`, `uplifted_stone`

## Option 3 of 4: Suggest the expansion of the Council.

Button text key: `STH_synthetics.55.c`

### Shows if

The option is only shown if:

- **Not:** Country flag *"coppelius_council_angry"* is set

### Effects

- Trigger event [STH_synthetics.103](https://www.stnewhorizons.org/ai/events/STH_synthetics.103.md) after 14 days (random delay up to 3 days)
- **Pick a random system:**
  - **Where:**
    - Star flag *"android_homeworld"* is set
  - Remember this globally as target *"coppelius_system"*
  - **Create Starbase:**
    - Size: Starbase (Level IV)
    - Owner: Event Target:Coppelius Council
    - Module: Shipyard
- **Pick a random country:**
  - **Where:**
    - Country flag *"coppelius_council"* is set
  - Set Graphical Culture: Generic 01
  - **Depending on:**
    - Trigger: Has Country Flag
    - **Stone Age:**
      - Remove country flag *"stone_age"*
      - **The root scope -> The owner:**
        - Set country flag *"uplifted_stone"*
    - **Bronze Age:**
      - Remove country flag *"bronze_age"*
      - **The root scope -> The owner:**
        - Set country flag *"uplifted_bronze"*
    - **Iron Age:**
      - Remove country flag *"iron_age"*
      - **If the following is true:**
        - Country flag *"was_bronze"* is set
      - **Then do:**
        - **The root scope -> The owner:**
          - Set country flag *"uplifted_bronze"*
    - **Late Medieval Age:**
      - Remove country flag *"late_medieval_age"*
    - **Renaissance Age:**
      - Remove country flag *"renaissance_age"*
    - **Steam Age:**
      - Remove country flag *"steam_age"*
    - **Industrial Age:**
      - Remove country flag *"industrial_age"*
    - **Machine Age:**
      - Remove country flag *"machine_age"*
    - **Atomic Age:**
      - Remove country flag *"atomic_age"*
    - **Early Space Age:**
      - Remove country flag *"early_space_age"*
    - **Warp-capable Age:**
      - Remove country flag *"warpcapable_age"*
  - Stnh Achieve Ftl Effect: **yes**
  - Apply opinion modifier *"opinion_enlightened_us"* towards The root scope -> The owner
  - **If the following is true:**
    - Country flag *"coppelius_council_pleased"* is set
  - **Then do:**
    - **Add Trust:**
      - `amount = 50`
      - Who: Root.Owner
    - Apply opinion modifier *"opinion_large_boost"* towards The root scope -> The owner
  - Set Country Type: Fail text
  - Set country flag *"sth_medium_country"*
  - **Pick a random owned ship:**
    - **Where:**
      - Ship size is **Primitive Space Station**
    - **The fleet:**
      - Destroy Fleet: THIS
  - Rename to **"The Android Coppelius Council"**
  - **For every owned planet:**
    - Demolish: **Primitive Dwellings**
    - Demolish: **Stone Palaces**
    - Demolish: **Primitive Farms**
    - Demolish: **Basic Factories**
    - Demolish: **Regional Capitals**
    - Demolish: **Urban Dwellings**
    - Add district: **City**
    - Add district: **Agricultural District**
    - Add district: **Industrial District**
    - Add district: **Commercial District**
    - Build: **Administration Complex**
- **Pick a random system:**
  - **Where:**
    - Star flag *"android_homeworld"* is set
  - **The star system:**
    - **If the following is true:**
      - **Starbase:**
        - **The owner:**
          - Is the same as The root scope
    - **Then do:**
      - **Starbase:**
        - Transfer ownership to: Target "coppelius council"
    - **Every System Planet:**
      - **Where:**
        - The owner exists
        - **The owner:**
          - Is the same as The root scope
      - Transfer ownership to: Target "coppelius council"

### Triggers events

- [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.103.md) (`STH_synthetics.103`)

### Flags set

`sth_medium_country`, `uplifted_bronze`, `uplifted_stone`

## Option 4 of 4: Offer a place in the Federation.

Button text key: `STH_synthetics.55.d`

### Shows if

The option is only shown if:

- Country flag *"coppelius_council_pleased"* is set
- Country flag *"la_sirena_outcome_best"* is set
- Country flag *"united_federation_of_planets"* is set

### Effects

- Trigger event [STH_synthetics.103](https://www.stnewhorizons.org/ai/events/STH_synthetics.103.md) after 14 days (random delay up to 3 days)
- **Pick a random system:**
  - **Where:**
    - Star flag *"android_homeworld"* is set
  - Remember this globally as target *"coppelius_system"*
  - **Create Starbase:**
    - Size: Starbase (Level IV)
    - Owner: Event Target:Coppelius Council
    - Module: Shipyard
- **Target "coppelius council":**
  - Set Graphical Culture: Generic 01
  - **Depending on:**
    - Trigger: Has Country Flag
    - **Stone Age:**
      - Remove country flag *"stone_age"*
      - **The root scope:**
        - Set country flag *"uplifted_stone"*
    - **Bronze Age:**
      - Remove country flag *"bronze_age"*
      - **The root scope:**
        - Set country flag *"uplifted_bronze"*
    - **Iron Age:**
      - Remove country flag *"iron_age"*
      - **If the following is true:**
        - Country flag *"was_bronze"* is set
      - **Then do:**
        - **The root scope:**
          - Set country flag *"uplifted_bronze"*
    - **Late Medieval Age:**
      - Remove country flag *"late_medieval_age"*
    - **Renaissance Age:**
      - Remove country flag *"renaissance_age"*
    - **Steam Age:**
      - Remove country flag *"steam_age"*
    - **Industrial Age:**
      - Remove country flag *"industrial_age"*
    - **Machine Age:**
      - Remove country flag *"machine_age"*
    - **Atomic Age:**
      - Remove country flag *"atomic_age"*
    - **Early Space Age:**
      - Remove country flag *"early_space_age"*
    - **Warp-capable Age:**
      - Remove country flag *"warpcapable_age"*
  - Stnh Achieve Ftl Effect: **yes**
  - Apply opinion modifier *"opinion_enlightened_us"* towards The root scope
  - Set Country Type: Fail text
  - Set country flag *"sth_medium_country"*
  - **If the following is true:**
    - **Any one of:**
      - Country flag *"united_federation_of_planets_member"* is set
      - **The root scope:**
        - Country flag *"united_federation_of_planets"* is set
  - **Then do:**
    - **Set Subject Of:**
      - Who: Root
      - Preset: United Federation of Planets Member World
    - **Change Country Flag:**
      - **Icon:**
        - Category: Trek
        - File: Federation4.Dds
      - **Background:**
        - Category: Backgrounds
        - File: 00 Solid.Dds
      - **Colors:**
        - blue
        - customcolor579
        - null
        - null
    - **The root scope:**
      - Trigger event [theFederation.1010](https://www.stnewhorizons.org/ai/events/theFederation.1010.md) after 2 days
  - **Pick a random owned ship:**
    - **Where:**
      - Ship size is **Primitive Space Station**
    - **The fleet:**
      - Destroy Fleet: THIS
  - **Change government:**
    - **Civics:**
      - Civic: Technological Revolution
      - Civic: Prime Directive
    - Authority: Federation Sector
  - Set Country Type: Ufp Member World
  - Stnh Set Capital Sector Name: **yes**
  - **For every owned planet:**
    - Demolish: **Primitive Dwellings**
    - Demolish: **Stone Palaces**
    - Demolish: **Primitive Farms**
    - Demolish: **Basic Factories**
    - Demolish: **Regional Capitals**
    - Demolish: **Urban Dwellings**
    - Add district: **City**
    - Add district: **Agricultural District**
    - Add district: **Industrial District**
    - Add district: **Commercial District**
    - Build: **Administration Complex**

### Triggers events

- [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.103.md) (`STH_synthetics.103`)
- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1010.md) (`theFederation.1010`)

### Flags set

`sth_medium_country`, `uplifted_bronze`, `uplifted_stone`

## Triggered By (3)

Events that fire this event:

- [The Day of Judgement](https://www.stnewhorizons.org/ai/events/STH_synthetics.51.md) (`STH_synthetics.51`) - via option 2 "Attempt to persuade the Androids against the plan.", option 4 "Do this and we will destroy you."
- [The Day of Judgement](https://www.stnewhorizons.org/ai/events/STH_synthetics.52.md) (`STH_synthetics.52`) - via option 2 "It is time you joined the galactic stage as an empire in your right.", option 3 "Reconsider your decision."
- [The Day of Judgement](https://www.stnewhorizons.org/ai/events/STH_synthetics.53.md) (`STH_synthetics.53`) - via option 1 "Come out of the shadows and join the galactic community.", option 2 "Reconsider your actions."

## Triggers (2)

Events this event fires:

- [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.103.md) (`STH_synthetics.103`) - from option 1, option 2, option 3, option 4
- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1010.md) (`theFederation.1010`) - from option 4

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`)
- depth 1: [\[From.GetName\] Rejects the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.119.md) (`theFederation.119`)
- depth 2: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.1170.md) (`theFederation.1170`)
- depth 3: [\[From.GetName\] Joins the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.1171.md) (`theFederation.1171`)
- depth 4: [Federation Membership](https://www.stnewhorizons.org/ai/events/STH_observation.600.md) (`STH_observation.600`)
- depth 5: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1010.md) (`theFederation.1010`)
- depth 6: [The revolution ends](https://www.stnewhorizons.org/ai/events/STH_synthetics.55.md) (`STH_synthetics.55`) <- **this event**

## Flags set by this event

`coppelius_council_angry_ignores`, `fallen_empire_synth_invasion_peace`, `sth_medium_country`, `uplifted_bronze`, `uplifted_stone`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
