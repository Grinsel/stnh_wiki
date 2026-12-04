# Naval Museum

- **Type:** Event
- **ID:** `STH_naval_museum.1000`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1000](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.1000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** Naval Museum (text key `STH_naval_museum.1000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleet_museum_room` ([image](https://www.stnewhorizons.org/pictures/starfleet_museum_room.webp))
- **Source file:** `STH_naval_museum_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Greetings, \[Root.GetRulerTitle\] \[Root.GetRulerName\]. My name is Commodore \[starfleet_naval_museum_administrator.GetName\] and I am the Starfleet liaison to this facility.

How can the Starfleet Historical Society assist you today?

**Condition** (this text is used if):

- **None of these:**
  - Country flag *"terran_empire"* is set
  - Country flag *"confederacy_of_earth"* is set

## Description variant 2 of 3

Long live the Empire, \[Root.GetRulerTitle\] \[Root.GetRulerName\]. My name is Commodore \[starfleet_naval_museum_administrator.GetName\] and I am the Imperial Starfleet liaison to this facility.

How can the Imperial Starfleet Historical Agency serve the Empire today?

**Condition** (this text is used if):

- Country flag *"terran_empire"* is set

## Description variant 3 of 3

A safe galaxy is a Human galaxy! \[Root.GetRulerTitle\] \[Root.GetRulerName\]. My name is Commodore \[starfleet_naval_museum_administrator.GetName\] and I am the Confederation Corps liaison to this facility.

How can the Earth Naval Museum serve the Empire today?

**Condition** (this text is used if):

- Country flag *"confederacy_of_earth"* is set

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"naval_museum_diplomacy_engaged"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_museum_diplomacy_engaged"*
- **FROM:**
  - Remember this as target *"starfleet_naval_museum_country"*
  - **The leader:**
    - Remember this as target *"starfleet_naval_museum_administrator"*

## Options (18)

1. The 'Starfleet Historical Society'?
2. The 'Imperial Starfleet Historical Agency'?
3. Show Scouts.
4. Show Support Craft.
5. Show Frigates.
6. Show Light Cruisers.
7. Show Long-Range Explorers.
8. Show Multi-Mission Vessels.
9. Show Heavy Cruisers.
10. Show Advanced Cruisers.
11. Show Exploration Cruisers.
12. Show Heavy Escorts.
13. Show Member World designs.
14. Show Troop Transports.
15. Mothball a Fleet.
16. Reactive a Mothballed Fleet.
17. Convert Fleet to Historical Museum.
18. Goodbye.

## Option 1 of 18: The 'Starfleet Historical Society'?

Button text key: `STH_naval_museum.1000.a`

### Shows if

The option is only shown if:

- **Not:** Country flag *"terran_empire"* is set

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The Starfleet Historical Society is a civilian organisation authorised by Starfleet to maintain and preserve retired starships. Our job is to ensure that future generations have access to the vessels which have been at the forefront of our exploration of the galaxy. In practical terms, we also facilitate the return of older vessels to active service, though this process can prove costly.
- Custom Gui: Enclave Curator Option

## Option 2 of 18: The 'Imperial Starfleet Historical Agency'?

Button text key: `STH_naval_museum.1000.terran.a`

### Shows if

The option is only shown if:

- Country flag *"terran_empire"* is set

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The Imperial Starfleet Historical Agency is a military organisation authorised by Starfleet to maintain and preserve retired starships. Our job is to ensure that future generations have access to the vessels which have been at the forefront of our conquest of the galaxy. In practical terms, we also facilitate the return of older vessels to active service, though this process can prove costly.
- Custom Gui: Enclave Curator Option

## Option 3 of 18: Show Scouts.

Button text key: `STH_naval_museum.1000.k`

### Requires

The option can only be picked if:

- **Hidden Trigger:**
  - Has researched **Shuttlepod** OR Is Tng Era:

### Shows if

The option is only shown if:

- **Hidden Trigger:**
  - Has researched **Shuttlepod** OR Is Tng Era:

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.3010](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md) (`STH_naval_museum.3010`)

## Option 4 of 18: Show Support Craft.

Button text key: `STH_naval_museum.1000.l`

### Requires

The option can only be picked if:

- **Hidden Trigger:**
  - Has researched **Shuttlepod** OR Is Tng Era:

### Shows if

The option is only shown if:

- **Hidden Trigger:**
  - Has researched **Shuttlepod** OR Is Tng Era:

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.3020](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md) (`STH_naval_museum.3020`)

## Option 5 of 18: Show Frigates.

Button text key: `STH_naval_museum.1000.b`

### Requires

The option can only be picked if:

- **Hidden Trigger:**
  - Has researched **Emmette-Type Frigate** OR Is Tng Era:

### Shows if

The option is only shown if:

- **Hidden Trigger:**
  - Has researched **Emmette-Type Frigate** OR Is Tng Era:

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1001](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md) (`STH_naval_museum.1001`)

## Option 6 of 18: Show Light Cruisers.

Button text key: `STH_naval_museum.1000.c`

### Requires

The option can only be picked if:

- Has researched **Light Cruiser Blueprints** OR Is Tng Era:

### Shows if

The option is only shown if:

- Has researched **Light Cruiser Blueprints** OR Is Tng Era:

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1002](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md) (`STH_naval_museum.1002`)

## Option 7 of 18: Show Long-Range Explorers.

Button text key: `STH_naval_museum.1000.d`

### Requires

The option can only be picked if:

- Has researched **Long-Range Explorer Advanced Prototype** OR Is Tng Era:

### Shows if

The option is only shown if:

- Has researched **Long-Range Explorer Advanced Prototype** OR Is Tng Era:

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1003](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md) (`STH_naval_museum.1003`)

## Option 8 of 18: Show Multi-Mission Vessels.

Button text key: `STH_naval_museum.1000.e`

### Requires

The option can only be picked if:

- Has researched **Multi-Mission Cruiser Blueprints** OR Is Tng Era:

### Shows if

The option is only shown if:

- Has researched **Multi-Mission Cruiser Blueprints** OR Is Tng Era:

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1004](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md) (`STH_naval_museum.1004`)

## Option 9 of 18: Show Heavy Cruisers.

Button text key: `STH_naval_museum.1000.f`

### Requires

The option can only be picked if:

- Has researched **Heavy Cruiser Blueprints** OR Is Tng Era:

### Shows if

The option is only shown if:

- Has researched **Heavy Cruiser Blueprints** OR Is Tng Era:

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1005](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md) (`STH_naval_museum.1005`)

## Option 10 of 18: Show Advanced Cruisers.

Button text key: `STH_naval_museum.1000.g`

### Requires

The option can only be picked if:

- Has researched **Advanced Cruiser Blueprints** OR Is Tng Era:

### Shows if

The option is only shown if:

- Has researched **Advanced Cruiser Blueprints** OR Is Tng Era:

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1006](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1006.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1006.md) (`STH_naval_museum.1006`)

## Option 11 of 18: Show Exploration Cruisers.

Button text key: `STH_naval_museum.1000.h`

### Requires

The option can only be picked if:

- Has researched **Exploration Cruiser Blueprints** OR Is Tng Era:

### Shows if

The option is only shown if:

- Has researched **Exploration Cruiser Blueprints** OR Is Tng Era:

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1007](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1007.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1007.md) (`STH_naval_museum.1007`)

## Option 12 of 18: Show Heavy Escorts.

Button text key: `STH_naval_museum.1000.i`

### Requires

The option can only be picked if:

- Has researched **Heavy Escort Blueprints** OR Is Tng Era:

### Shows if

The option is only shown if:

- Has researched **Heavy Escort Blueprints** OR Is Tng Era:

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1008](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1008.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1008.md) (`STH_naval_museum.1008`)

## Option 13 of 18: Show Member World designs.

Button text key: `STH_naval_museum.1000.j`

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set
- **Not:** Country flag *"terran_empire"* is set

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.3000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3000.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3000.md) (`STH_naval_museum.3000`)

## Option 14 of 18: Show Troop Transports.

Button text key: `STH_naval_museum.1000.m`

### Requires

The option can only be picked if:

- Has researched **Shuttlepod** OR Is Tng Era:

### Shows if

The option is only shown if:

- Has researched **Shuttlepod** OR Is Tng Era:

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1009](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md)

### Triggers events

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md) (`STH_naval_museum.1009`)

## Option 15 of 18: Mothball a Fleet.

Button text key: `STH_naval_museum.1000.n`

### Requires

The option can only be picked if:

- Years passed: more than 30
- **Not:** Country flag *"fleet_mothball_cooldown"* is set

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.5000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5000.md)

### Triggers events

- [Fleet Mothballing Operations](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5000.md) (`STH_naval_museum.5000`)

## Option 16 of 18: Reactive a Mothballed Fleet.

Button text key: `STH_naval_museum.1000.o`

### Requires

The option can only be picked if:

- Years passed: more than 30
- **For any owned fleet where:**
  - Fleet flag *"fleet_has_been_mothballed"* is set
- **Not:** Country flag *"fleet_reactivate_cooldown"* is set
- **Not:** Is at war

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.5003](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5003.md)

### Triggers events

- [Reactivate a Mothballed Fleet](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5003.md) (`STH_naval_museum.5003`)

## Option 17 of 18: Convert Fleet to Historical Museum.

Button text key: `STH_naval_museum.1000.p`

### Requires

The option can only be picked if:

- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: more than 100
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: more than 15
- **For any owned fleet where:**
  - Fleet flag *"fleet_has_been_mothballed"* is set
- **Not:** Country flag *"fleet_convert_cooldown"* is set

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.5010](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5010.md)

### Triggers events

- [Convert to a Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5010.md) (`STH_naval_museum.5010`)

## Option 18 of 18: Goodbye.

Button text key: `STH_naval_museum.1000.z`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Remove country flag *"naval_museum_diplomacy_engaged"*

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Remove country flag *"naval_museum_diplomacy_engaged"*

## Triggered By (18)

Events that fire this event:

- [`STH_naval_museum.1`](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1.md) - via its own effects (not a specific option)
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md) (`STH_naval_museum.1001`) - via option 15 "Back."
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md) (`STH_naval_museum.1002`) - via option 23 "Back."
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md) (`STH_naval_museum.1003`) - via option 17 "Back."
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md) (`STH_naval_museum.1004`) - via option 21 "Back."
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md) (`STH_naval_museum.1005`) - via option 21 "Back."
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1006.md) (`STH_naval_museum.1006`) - via option 11 "Back."
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1007.md) (`STH_naval_museum.1007`) - via option 9 "Back."
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1008.md) (`STH_naval_museum.1008`) - via option 11 "Back."
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md) (`STH_naval_museum.1009`) - via option 15 "Back."
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3000.md) (`STH_naval_museum.3000`) - via option 11 "Back."
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md) (`STH_naval_museum.3010`) - via option 15 "Back."
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md) (`STH_naval_museum.3020`) - via option 17 "Back."
- [Fleet Mothballing Operations](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5000.md) (`STH_naval_museum.5000`) - via option 8 "Back."
- [Reactivate a Mothballed Fleet](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5003.md) (`STH_naval_museum.5003`) - via option 6 "Back."
- [Convert to a Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5010.md) (`STH_naval_museum.5010`) - via option 6 "Back."
- [Museum Fleet](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5011.md) (`STH_naval_museum.5011`) - via option 5 "Back."
- [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`) - via option 5 "Starfleet Naval Museum Menu.", option 6 "Terran Naval Museum Menu.", option 7 "Confederation Naval Museum Menu."

## Triggers (15)

Events this event fires:

- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1001.md) (`STH_naval_museum.1001`) - from option 5
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1002.md) (`STH_naval_museum.1002`) - from option 6
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1003.md) (`STH_naval_museum.1003`) - from option 7
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1004.md) (`STH_naval_museum.1004`) - from option 8
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1005.md) (`STH_naval_museum.1005`) - from option 9
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1006.md) (`STH_naval_museum.1006`) - from option 10
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1007.md) (`STH_naval_museum.1007`) - from option 11
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1008.md) (`STH_naval_museum.1008`) - from option 12
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1009.md) (`STH_naval_museum.1009`) - from option 14
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3000.md) (`STH_naval_museum.3000`) - from option 13
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3010.md) (`STH_naval_museum.3010`) - from option 3
- [Starfleet Historical Society](https://www.stnewhorizons.org/ai/events/STH_naval_museum.3020.md) (`STH_naval_museum.3020`) - from option 4
- [Fleet Mothballing Operations](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5000.md) (`STH_naval_museum.5000`) - from option 15
- [Reactivate a Mothballed Fleet](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5003.md) (`STH_naval_museum.5003`) - from option 16
- [Convert to a Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5010.md) (`STH_naval_museum.5010`) - from option 17

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 9.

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
- depth 9: [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`) <- **this event**

## Flags set by this event

`naval_museum_diplomacy_engaged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
