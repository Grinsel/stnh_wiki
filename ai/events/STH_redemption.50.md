# Rebel Attack

- **Type:** Event
- **ID:** `STH_redemption.50`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.50](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.50)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** Rebel Attack (text key `STH_redemption.50.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_klingon_ship` ([image](https://www.stnewhorizons.org/pictures/klingon.webp))
- **Source file:** `STH_redemption_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

As Gowron dons the ceremonial robe of the High Chancellor, his forces make their move to arrest members of the House of Duras who had not previously fled Qo'noS a fleet of rebel sympathisers decloak and begin to open fire in an attempt to cover the escape of Duras' forces.

**Condition** (this text is used if):

- Global flag *"redemption_event_gowron"* is set

## Description variant 2 of 2

As Duras dons the ceremonial robe of the High Chancellor, his forces make their move to arrest members of Gowrons team who had not previously fled Qo'noS a fleet of rebel sympathisers decloak and begin to open fire in an attempt to cover the escape of Gowron and his commanders.

**Condition** (this text is used if):

- Global flag *"redemption_event_duras"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"redemption_event_attack_1"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Qunos
  - Remember this as target *"klingon_homeworld_location"*

## Options (2)

1. Red Alert.
2. Red Alert.

## Option 1 of 2: Red Alert.

Button text key: `STH_redemption.50.a`

### Shows if

The option is only shown if:

- Global flag *"redemption_event_gowron"* is set

### Effects

- **Create a new country:**
  - Name: Duras Sympathisers
  - Type: Pirate
  - Species: Event Target:KlingonSpecies
  - Name List: Klingon
  - **Flag:**
    - **Icon:**
      - Category: Trek Houses
      - File: Ho Duras.Dds
    - **Background:**
      - Category: Backgrounds
      - File: Circle.Dds
    - **Colors:**
      - customcolor2001
      - customcolor2001
      - null
      - null
  - **Effect:**
    - Set country flag *"sth_event_country"*
    - **Copy Techs From:**
      - **Target:** event_target:klingon_empire
    - Set country flag *"duras_sympathisers_country"*
    - Establish Communications No Message: Event Target:Klingon Empire
    - Establish Communications No Message: Event Target:United Federation Of Planets
    - **Set Faction Hostility:**
      - Become hostile towards yes
- **Pick a random country:**
  - **Where:**
    - Country flag *"duras_sympathisers_country"* is set
  - +0.000005 Create Fleet From Naval Cap
  - **The newly created fleet:**
    - Set fleet flag *"duras_sympathisers_country_fleet"*
    - Set Location: Event Target:Klingon Homeworld Location

### Flags set

`duras_sympathisers_country`, `duras_sympathisers_country_fleet`, `sth_event_country`

## Option 2 of 2: Red Alert.

Button text key: `STH_redemption.50.a`

### Shows if

The option is only shown if:

- Global flag *"redemption_event_duras"* is set

### Effects

- **Create a new country:**
  - Name: Gowron Sympathisers
  - Type: Pirate
  - Species: Event Target:KlingonSpecies
  - Name List: Klingon
  - **Flag:**
    - **Icon:**
      - Category: Trek Houses
      - File: Ho Gowron.Dds
    - **Background:**
      - Category: Backgrounds
      - File: Circle.Dds
    - **Colors:**
      - customcolor2001
      - customcolor2001
      - null
      - null
  - **Effect:**
    - Set country flag *"sth_event_country"*
    - **Copy Techs From:**
      - **Target:** event_target:klingon_empire
    - Set country flag *"gowron_sympathisers_country"*
    - Establish Communications No Message: Event Target:Klingon Empire
    - Establish Communications No Message: Event Target:United Federation Of Planets
    - **Set Faction Hostility:**
      - Become hostile towards yes
- **Pick a random country:**
  - **Where:**
    - Country flag *"gowron_sympathisers_country"* is set
  - +0.000005 Create Fleet From Naval Cap
  - **The newly created fleet:**
    - Set fleet flag *"gowron_sympathisers_country_fleet"*
    - Set Location: Event Target:Klingon Homeworld Location

### Flags set

`gowron_sympathisers_country`, `gowron_sympathisers_country_fleet`, `sth_event_country`

## Triggered By (3)

Events that fire this event:

- [The New Chancellor](https://www.stnewhorizons.org/ai/events/STH_redemption.47.md) (`STH_redemption.47`) - via option 2 "Send the invites."
- [Message from the Klingon Empire](https://www.stnewhorizons.org/ai/events/STH_redemption.48.md) (`STH_redemption.48`) - via option 2 "We have served our part."
- [`STH_redemption.49`](https://www.stnewhorizons.org/ai/events/STH_redemption.49.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [The New Chancellor](https://www.stnewhorizons.org/ai/events/STH_redemption.47.md) (`STH_redemption.47`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The New Chancellor](https://www.stnewhorizons.org/ai/events/STH_redemption.47.md) (`STH_redemption.47`)
- depth 1: [Message from the Klingon Empire](https://www.stnewhorizons.org/ai/events/STH_redemption.48.md) (`STH_redemption.48`)
- depth 1: [Rebel Attack](https://www.stnewhorizons.org/ai/events/STH_redemption.50.md) (`STH_redemption.50`) <- **this event**
- depth 2: [`STH_redemption.49`](https://www.stnewhorizons.org/ai/events/STH_redemption.49.md)

## Flags set by this event

`duras_sympathisers_country`, `duras_sympathisers_country_fleet`, `gowron_sympathisers_country`, `gowron_sympathisers_country_fleet`, `redemption_event_attack_1`, `sth_event_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
