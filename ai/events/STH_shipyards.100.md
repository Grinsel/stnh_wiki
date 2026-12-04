# Flagship Designs

- **Type:** Event
- **ID:** `STH_shipyards.100`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.100](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** Flagship Designs (text key `STH_shipyards.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `utopia_planitia_room` ([image](https://www.stnewhorizons.org/pictures/utopia_planitia_room.webp))
- **Source file:** `STH_naval_shipyards_events.txt`

## Description

New Flagship designs will be available here. There are two different options available for each class. You can build either

Science Focused Flagships: This version of the flagship is science focused and allows Scientists or Heroic Scientists to survey and explore new systems.

Military Focused Flagships: This version of the flagship is military focused and allows Admirals or Heroic Admirals to lead fleets into conflict to defend the Federation borders.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_shipyards_diplomacy_engaged"*

## Options (11)

1. Constitution-Class.
2. Refit the Enterprise.
3. Constitution II-Class.
4. Excelsior-Class.
5. Ambassador-Class.
6. Galaxy-Class.
7. Sovereign-Class.
8. Odyssey-Class.
9. The Enterprise-G.
10. Back.
11. Goodbye.

## Option 1 of 11: Constitution-Class.

Button text key: `STH_shipyards.100.con`

### Shows if

The option is only shown if:

- Has researched **Constitution & Federation Class Heavy Cruisers** OR Has researched **Advanced Cruiser Blueprints**

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_shipyards.120](https://www.stnewhorizons.org/ai/events/STH_shipyards.120.md)
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [Constitution-Class Cruiser](https://www.stnewhorizons.org/ai/events/STH_shipyards.120.md) (`STH_shipyards.120`)

## Option 2 of 11: Refit the Enterprise.

Button text key: `STH_shipyards.122.a`

### Shows if

The option is only shown if:

- Has researched **The Grand Experiment**
- **Not:** Country flag *"enterprise_refit_utopia"* is set
- **For any owned ship where:**
  - Ship flag *"hero_ship_enterprise"* is set

### Effects

- Custom Gui: STH Green Option
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"hero_ship_enterprise"* is set
  - Trigger event [STH_hero_ship.61](https://www.stnewhorizons.org/ai/events/STH_hero_ship.61.md) after 2 days

### Triggers events

- [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.61.md) (`STH_hero_ship.61`)

## Option 3 of 11: Constitution II-Class.

Button text key: `STH_shipyards.100.cona`

### Shows if

The option is only shown if:

- Has researched **The Grand Experiment**

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_shipyards.133](https://www.stnewhorizons.org/ai/events/STH_shipyards.133.md)
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [Constitution II-Class Starship](https://www.stnewhorizons.org/ai/events/STH_shipyards.133.md) (`STH_shipyards.133`)

## Option 4 of 11: Excelsior-Class.

Button text key: `STH_shipyards.100.exc`

### Shows if

The option is only shown if:

- Has researched **Third Generation Starship Technologies**

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_shipyards.130](https://www.stnewhorizons.org/ai/events/STH_shipyards.130.md)
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [Excelsior-Class Starship](https://www.stnewhorizons.org/ai/events/STH_shipyards.130.md) (`STH_shipyards.130`)

## Option 5 of 11: Ambassador-Class.

Button text key: `STH_shipyards.100.amb`

### Shows if

The option is only shown if:

- Has researched **Exploration Cruiser Blueprints**

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_shipyards.140](https://www.stnewhorizons.org/ai/events/STH_shipyards.140.md)
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [Ambassador-Class Explorer](https://www.stnewhorizons.org/ai/events/STH_shipyards.140.md) (`STH_shipyards.140`)

## Option 6 of 11: Galaxy-Class.

Button text key: `STH_shipyards.100.gal`

### Shows if

The option is only shown if:

- Has researched **The Galaxy Project**

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_shipyards.150](https://www.stnewhorizons.org/ai/events/STH_shipyards.150.md)
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [Galaxy-Class Explorer](https://www.stnewhorizons.org/ai/events/STH_shipyards.150.md) (`STH_shipyards.150`)

## Option 7 of 11: Sovereign-Class.

Button text key: `STH_shipyards.100.sov`

### Shows if

The option is only shown if:

- Has researched **Streamlined Hull Design**

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_shipyards.160](https://www.stnewhorizons.org/ai/events/STH_shipyards.160.md)
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [Sovereign-Class Assault Crusier](https://www.stnewhorizons.org/ai/events/STH_shipyards.160.md) (`STH_shipyards.160`)

## Option 8 of 11: Odyssey-Class.

Button text key: `STH_shipyards.100.ody`

### Shows if

The option is only shown if:

- Has researched **Future-Tech Starship Design**

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_shipyards.163](https://www.stnewhorizons.org/ai/events/STH_shipyards.163.md)
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [Odyssey-Class Command Crusier](https://www.stnewhorizons.org/ai/events/STH_shipyards.163.md) (`STH_shipyards.163`)

## Option 9 of 11: The Enterprise-G.

Button text key: `STH_shipyards.100.entg`

### Requires

The option can only be picked if:

- **Not:** Country flag *"enterpriseG_comissioned"* is set

### Shows if

The option is only shown if:

- Has researched **Future-Tech Starship Design**

### Effects

- Custom Gui: STH Green Option
- Trigger event [STH_shipyards.170](https://www.stnewhorizons.org/ai/events/STH_shipyards.170.md)
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [To Boldly Go...](https://www.stnewhorizons.org/ai/events/STH_shipyards.170.md) (`STH_shipyards.170`)

## Option 10 of 11: Back.

Button text key: `STH_naval_museum.1001.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_shipyards.10](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md)
  - Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)

## Option 11 of 11: Goodbye.

Button text key: `STH_naval_museum.1001.z`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Remove country flag *"naval_shipyards_diplomacy_engaged"*
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"utopia_leader"* is set
    - **Kill leader:**
      - Show Notification: **no**

## Triggered By (1)

Events that fire this event:

- [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`) - via option 3 "Display Available Flagships."

## Triggers (10)

Events this event fires:

- [USS Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.61.md) (`STH_hero_ship.61`) - from option 2
- [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`) - from option 10
- [Constitution-Class Cruiser](https://www.stnewhorizons.org/ai/events/STH_shipyards.120.md) (`STH_shipyards.120`) - from option 1
- [Excelsior-Class Starship](https://www.stnewhorizons.org/ai/events/STH_shipyards.130.md) (`STH_shipyards.130`) - from option 4
- [Constitution II-Class Starship](https://www.stnewhorizons.org/ai/events/STH_shipyards.133.md) (`STH_shipyards.133`) - from option 3
- [Ambassador-Class Explorer](https://www.stnewhorizons.org/ai/events/STH_shipyards.140.md) (`STH_shipyards.140`) - from option 5
- [Galaxy-Class Explorer](https://www.stnewhorizons.org/ai/events/STH_shipyards.150.md) (`STH_shipyards.150`) - from option 6
- [Sovereign-Class Assault Crusier](https://www.stnewhorizons.org/ai/events/STH_shipyards.160.md) (`STH_shipyards.160`) - from option 7
- [Odyssey-Class Command Crusier](https://www.stnewhorizons.org/ai/events/STH_shipyards.163.md) (`STH_shipyards.163`) - from option 8
- [To Boldly Go...](https://www.stnewhorizons.org/ai/events/STH_shipyards.170.md) (`STH_shipyards.170`) - from option 9

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [The Enterprise-B](https://www.stnewhorizons.org/ai/events/STH_tng.50.md) (`STH_tng.50`)
- depth 5: [USS Enterprise NCC-1701-B Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.131.md) (`STH_shipyards.131`)
- depth 6: [Excelsior-Class Starship](https://www.stnewhorizons.org/ai/events/STH_shipyards.130.md) (`STH_shipyards.130`)
- depth 7: [Flagship Designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.100.md) (`STH_shipyards.100`) <- **this event**

## Flags set by this event

`naval_shipyards_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
