# Available Starship designs

- **Type:** Event
- **ID:** `STH_shipyards.31`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.31](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.31)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** Available Starship designs (text key `STH_shipyards.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `utopia_planitia_room` ([image](https://www.stnewhorizons.org/pictures/utopia_planitia_room.webp))
- **Source file:** `STH_naval_shipyards_events.txt`

## Description

The following starship variants have been passed to the ASDB are are ready to be commissioned.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"naval_shipyards_diplomacy_engaged"*

## Options (16)

1. USS Stargazer NCC-2893.
2. USS Excalibur NCC-26517.
3. USS Resolute NCC-92317.
4. USS Defiant NX-74205.
5. USS Defiant-A.
6. USS Defiant-B.
7. Kiri Kin Tha Class Cruiser.
8. USS Prometheus NX-59650.
9. USS Cerritos NCC-75567.
10. USS Archimedes NCC-83002.
11. USS Voyager NCC-74656-A.
12. USS Voyager NCC-74656-B.
13. USS Excelsior NCC-42037.
14. USS Typhon NX-85808.
15. Back.
16. Goodbye.

## Option 1 of 16: USS Stargazer NCC-2893.

Button text key: `STH_shipyards.30.f`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_fed_mmv_constellation"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 900
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 300
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 300
  - **Resource Stockpile Compare:**
    - Resource: Topaline
    - Value: at least 5
  - **Resource Stockpile Compare:**
    - Resource: Kemocite
    - Value: at least 4

### Shows if

The option is only shown if:

- Has researched **Exploration Cruiser Blueprints**
- **Not:** Country flag *"stargazer_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -900, Trained Officers -300, Dilithium -300, Topaline -5, Kemocite -4
- Trigger event [STH_shipyards.505](https://www.stnewhorizons.org/ai/events/STH_shipyards.505.md) after 280 days
- Set country flag *"stargazer_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +281 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.505.md) (`STH_shipyards.505`)

### Flags set

`stargazer_comissioned`

## Option 2 of 16: USS Excalibur NCC-26517.

Button text key: `STH_shipyards.30.g`

### Requires

The option can only be picked if:

- **Not:** Country flag *"terran_empire"* is set
- **The owner:**
  - **Not:** Country flag *"drydock_fed_exploration_cruiser_ambassador"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 1200
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 300
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 300
  - **Resource Stockpile Compare:**
    - Resource: Topaline
    - Value: at least 10
  - **Resource Stockpile Compare:**
    - Resource: Kemocite
    - Value: at least 5

### Shows if

The option is only shown if:

- Has researched **Exploration Cruiser Blueprints**
- **Not:** Country flag *"excalibur_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -1200, Trained Officers -300, Dilithium -300, Topaline -10, Kemocite -5
- Trigger event [STH_shipyards.507](https://www.stnewhorizons.org/ai/events/STH_shipyards.507.md) after 300 days
- Set country flag *"excalibur_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +301 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.507.md) (`STH_shipyards.507`)

### Flags set

`excalibur_comissioned`

## Option 3 of 16: USS Resolute NCC-92317.

Button text key: `STH_shipyards.30.res`

### Requires

The option can only be picked if:

- **Not:** Country flag *"terran_empire"* is set
- **The owner:**
  - **Not:** Country flag *"drydock_fed_light_cruiser_centaur"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 1100
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 215
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 200
  - **Resource Stockpile Compare:**
    - Resource: Topaline
    - Value: at least 5
  - **Resource Stockpile Compare:**
    - Resource: Kemocite
    - Value: at least 2

### Shows if

The option is only shown if:

- Has researched **Third Generation Starship Technologies**
- Country flag *"resolute_available"* is set
- **Not:** Country flag *"resolute_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -1100, Trained Officers -215, Dilithium -200, Topaline -5, Kemocite -2
- Trigger event [STH_shipyards.529](https://www.stnewhorizons.org/ai/events/STH_shipyards.529.md) after 285 days
- Set country flag *"resolute_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +286 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [USS Resolute NCC-92317 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.529.md) (`STH_shipyards.529`)

### Flags set

`resolute_comissioned`

## Option 4 of 16: USS Defiant NX-74205.

Button text key: `STH_shipyards.30.h`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_fed_heavy_escort_defiant"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 1400
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 40
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 300
  - **Resource Stockpile Compare:**
    - Resource: Topaline
    - Value: at least 20
  - **Resource Stockpile Compare:**
    - Resource: Kemocite
    - Value: at least 10

### Shows if

The option is only shown if:

- Has researched **Heavy Escort Blueprints**
- **Not:** Country flag *"defiant_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -1400, Trained Officers -40, Dilithium -300, Topaline -20, Kemocite -10
- Trigger event [STH_shipyards.508](https://www.stnewhorizons.org/ai/events/STH_shipyards.508.md) after 275 days
- Set country flag *"defiant_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +276 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.508.md) (`STH_shipyards.508`)

### Flags set

`defiant_comissioned`

## Option 5 of 16: USS Defiant-A.

Button text key: `STH_shipyards.30.defa`

### Requires

The option can only be picked if:

- **The owner:**
  - Country flag *"defiant_comissioned"* is set
  - **Not:** Country flag *"drydock_fed_heavy_escort_defiant"* is set
  - **None of the following:**
    - **For any owned ship where:**
      - Ship flag *"legend_defiant"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 1400
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 40
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 300
  - **Resource Stockpile Compare:**
    - Resource: Topaline
    - Value: at least 20
  - **Resource Stockpile Compare:**
    - Resource: Kemocite
    - Value: at least 10

### Shows if

The option is only shown if:

- Has researched **Heavy Escort Blueprints**
- **Not:** Country flag *"defiantA_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -1400, Trained Officers -40, Dilithium -300, Topaline -20, Kemocite -10
- Trigger event [STH_shipyards.532](https://www.stnewhorizons.org/ai/events/STH_shipyards.532.md) after 275 days
- Set country flag *"defiantA_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +276 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.532.md) (`STH_shipyards.532`)

### Flags set

`defiantA_comissioned`

## Option 6 of 16: USS Defiant-B.

Button text key: `STH_shipyards.30.defb`

### Requires

The option can only be picked if:

- **The owner:**
  - Country flag *"defiant_comissioned"* is set
  - Country flag *"defiantA_comissioned"* is set
  - **Not:** Country flag *"drydock_fed_heavy_escort_defiant"* is set
  - **None of the following:**
    - **For any owned ship where:**
      - Ship flag *"legend_defiant"* is set
  - **None of the following:**
    - **For any owned ship where:**
      - Ship flag *"legend_defiantA"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 1400
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 40
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 300
  - **Resource Stockpile Compare:**
    - Resource: Topaline
    - Value: at least 20
  - **Resource Stockpile Compare:**
    - Resource: Kemocite
    - Value: at least 10

### Shows if

The option is only shown if:

- Has researched **Vigilant Class Refit**
- **Not:** Country flag *"defiantB_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -1400, Trained Officers -40, Dilithium -300, Topaline -20, Kemocite -10
- Trigger event [STH_shipyards.533](https://www.stnewhorizons.org/ai/events/STH_shipyards.533.md) after 275 days
- Set country flag *"defiantB_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +276 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.533.md) (`STH_shipyards.533`)

### Flags set

`defiantB_comissioned`

## Option 7 of 16: Kiri Kin Tha Class Cruiser.

Button text key: `STH_shipyards.30.o`

### Requires

The option can only be picked if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 1400
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 40
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 300
  - **Resource Stockpile Compare:**
    - Resource: Topaline
    - Value: at least 20
  - **Resource Stockpile Compare:**
    - Resource: Kemocite
    - Value: at least 10

### Shows if

The option is only shown if:

- Has researched **Kiri Kin Tha Heavy Vulcan Explorer**
- **Not:** Country flag *"kiri_kin_tha_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -1300, Trained Officers -360, Dilithium -302, Topaline -4, Kemocite -11, Tallonian Crystal -13
- Trigger event [STH_shipyards.514](https://www.stnewhorizons.org/ai/events/STH_shipyards.514.md) after 180 days
- Set country flag *"kiri_kin_tha_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +181 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.514.md) (`STH_shipyards.514`)

### Flags set

`kiri_kin_tha_comissioned`

## Option 8 of 16: USS Prometheus NX-59650.

Button text key: `STH_shipyards.30.i`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_fed_heavy_escort_prometheus"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 1200
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 200
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 300
  - **Resource Stockpile Compare:**
    - Resource: Topaline
    - Value: at least 20
  - **Resource Stockpile Compare:**
    - Resource: Kemocite
    - Value: at least 15

### Shows if

The option is only shown if:

- Has researched **Future-Tech Overhaul**
- **Not:** Country flag *"prometheus_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -1200, Trained Officers -200, Dilithium -300, Topaline -20, Kemocite -15
- Trigger event [STH_shipyards.506](https://www.stnewhorizons.org/ai/events/STH_shipyards.506.md) after 380 days
- Set country flag *"prometheus_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +381 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.506.md) (`STH_shipyards.506`)

### Flags set

`prometheus_comissioned`

## Option 9 of 16: USS Cerritos NCC-75567.

Button text key: `STH_shipyards.30.p`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_fed_frigate_california"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 1000
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 350
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 100
  - **Resource Stockpile Compare:**
    - Resource: Topaline
    - Value: at least 15
  - **Resource Stockpile Compare:**
    - Resource: Kemocite
    - Value: at least 15

### Shows if

The option is only shown if:

- Has researched **Galaxy Project Design Principles**
- **Not:** Country flag *"cerritos_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -1000, Trained Officers -250, Dilithium -100, Topaline -15, Kemocite -15
- Trigger event [STH_shipyards.517](https://www.stnewhorizons.org/ai/events/STH_shipyards.517.md) after 210 days
- Set country flag *"cerritos_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +211 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [USS Cerritos NCC-75567 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.517.md) (`STH_shipyards.517`)

### Flags set

`cerritos_comissioned`

## Option 10 of 16: USS Archimedes NCC-83002.

Button text key: `STH_shipyards.30.t`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_fed_advanced_cruiser_obena"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 1700
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 650
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 100
  - **Resource Stockpile Compare:**
    - Resource: Topaline
    - Value: at least 20
  - **Resource Stockpile Compare:**
    - Resource: Kemocite
    - Value: at least 20

### Shows if

The option is only shown if:

- Has researched **Next Generation Excelsior Project**
- **Not:** Country flag *"archimedes_complete"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -1700, Trained Officers -650, Dilithium -100, Topaline -20, Kemocite -20
- Trigger event [STH_shipyards.519](https://www.stnewhorizons.org/ai/events/STH_shipyards.519.md) after 377 days
- Set country flag *"archimedes_complete"*
- **Sth Advanced Shipyard Begin Construction:**
  - +378 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [USS Archimedes NCC-83002 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.519.md) (`STH_shipyards.519`)

### Flags set

`archimedes_complete`

## Option 11 of 16: USS Voyager NCC-74656-A.

Button text key: `STH_shipyards.30.voya`

### Requires

The option can only be picked if:

- **The owner:**
  - Country flag *"voyager_utopia"* is set OR Country flag *"voyager_complete"* is set
  - **None of the following:**
    - **For any owned ship where:**
      - Ship flag *"voyager"* is set
  - **None of the following:**
    - **For any owned ship where:**
      - Ship flag *"legend_voyager"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 1450
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 390
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 100
  - **Resource Stockpile Compare:**
    - Resource: Topaline
    - Value: at least 20
  - **Resource Stockpile Compare:**
    - Resource: Kemocite
    - Value: at least 20

### Shows if

The option is only shown if:

- Has researched **Treats from the Delta Quadrant**
- Country flag *"united_federation_of_planets"* is set
- **Not:** Country flag *"voyagerA_complete"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -1450, Trained Officers -390, Dilithium -100, Topaline -20, Kemocite -20
- Trigger event [STH_shipyards.531](https://www.stnewhorizons.org/ai/events/STH_shipyards.531.md) after 340 days
- Set country flag *"voyagerA_complete"*
- **Sth Advanced Shipyard Begin Construction:**
  - +341 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [USS Voyager-A](https://www.stnewhorizons.org/ai/events/STH_shipyards.531.md) (`STH_shipyards.531`)

### Flags set

`voyagerA_complete`

## Option 12 of 16: USS Voyager NCC-74656-B.

Button text key: `STH_shipyards.30.voyb`

### Requires

The option can only be picked if:

- **The owner:**
  - Country flag *"voyager_utopia"* is set OR Country flag *"voyagerA_complete"* is set
  - **None of the following:**
    - **For any owned ship where:**
      - Ship flag *"voyager_a"* is set
  - **None of the following:**
    - **For any owned ship where:**
      - Ship flag *"legend_voyager_a"* is set
  - **None of the following:**
    - **For any owned ship where:**
      - Ship flag *"legend_voyagerA"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 1490
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 400
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 100
  - **Resource Stockpile Compare:**
    - Resource: Topaline
    - Value: at least 20
  - **Resource Stockpile Compare:**
    - Resource: Kemocite
    - Value: at least 20

### Shows if

The option is only shown if:

- Has researched **The Future Generation Ships**
- Country flag *"united_federation_of_planets"* is set
- **Not:** Country flag *"voyagerB_complete"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -1490, Trained Officers -400, Dilithium -100, Topaline -20, Kemocite -20
- Trigger event [STH_shipyards.527](https://www.stnewhorizons.org/ai/events/STH_shipyards.527.md) after 360 days
- Set country flag *"voyagerB_complete"*
- **Sth Advanced Shipyard Begin Construction:**
  - +361 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [USS Voyager NCC-74656-B Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.527.md) (`STH_shipyards.527`)

### Flags set

`voyagerB_complete`

## Option 13 of 16: USS Excelsior NCC-42037.

Button text key: `STH_shipyards.30.excel2`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_fed_advanced_cruiser_obena"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 1600
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 60
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 100
  - **Resource Stockpile Compare:**
    - Resource: Topaline
    - Value: at least 20
  - **Resource Stockpile Compare:**
    - Resource: Kemocite
    - Value: at least 20

### Shows if

The option is only shown if:

- Has researched **Next Generation Excelsior Project**
- **Not:** Country flag *"excelsior_2_complete"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -1600, Trained Officers -600, Dilithium -100, Topaline -20, Kemocite -20
- Trigger event [STH_shipyards.521](https://www.stnewhorizons.org/ai/events/STH_shipyards.521.md) after 350 days
- Set country flag *"excelsior_2_complete"*
- **Sth Advanced Shipyard Begin Construction:**
  - +351 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.521.md) (`STH_shipyards.521`)

### Flags set

`excelsior_2_complete`

## Option 14 of 16: USS Typhon NX-85808.

Button text key: `STH_shipyards.30.w`

### Requires

The option can only be picked if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 1700
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 650
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 100
  - **Resource Stockpile Compare:**
    - Resource: Topaline
    - Value: at least 20
  - **Resource Stockpile Compare:**
    - Resource: Kemocite
    - Value: at least 20

### Shows if

The option is only shown if:

- Has researched **Typhon Class Carrier**
- **Not:** Country flag *"typhon_complete"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -1700, Trained Officers -650, Dilithium -100, Topaline -20, Kemocite -20
- Trigger event [STH_shipyards.524](https://www.stnewhorizons.org/ai/events/STH_shipyards.524.md) after 345 days
- Set country flag *"typhon_complete"*
- **Sth Advanced Shipyard Begin Construction:**
  - +346 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.524.md) (`STH_shipyards.524`)

### Flags set

`typhon_complete`

## Option 15 of 16: Back.

Button text key: `STH_naval_museum.1001.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_shipyards.29](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md)
  - Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)

## Option 16 of 16: Goodbye.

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

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`) - via option 3 "2290-2360 Era Ships."

## Triggers (15)

Events this event fires:

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`) - from option 15
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.505.md) (`STH_shipyards.505`) - from option 1
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.506.md) (`STH_shipyards.506`) - from option 8
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.507.md) (`STH_shipyards.507`) - from option 2
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.508.md) (`STH_shipyards.508`) - from option 4
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.514.md) (`STH_shipyards.514`) - from option 7
- [USS Cerritos NCC-75567 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.517.md) (`STH_shipyards.517`) - from option 9
- [USS Archimedes NCC-83002 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.519.md) (`STH_shipyards.519`) - from option 10
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.521.md) (`STH_shipyards.521`) - from option 13
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.524.md) (`STH_shipyards.524`) - from option 14
- [USS Voyager NCC-74656-B Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.527.md) (`STH_shipyards.527`) - from option 12
- [USS Resolute NCC-92317 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.529.md) (`STH_shipyards.529`) - from option 3
- [USS Voyager-A](https://www.stnewhorizons.org/ai/events/STH_shipyards.531.md) (`STH_shipyards.531`) - from option 11
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.532.md) (`STH_shipyards.532`) - from option 5
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.533.md) (`STH_shipyards.533`) - from option 6

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.31.md) (`STH_shipyards.31`) <- **this event**

## Flags set by this event

`archimedes_complete`, `cerritos_comissioned`, `defiant_comissioned`, `defiantA_comissioned`, `defiantB_comissioned`, `excalibur_comissioned`, `excelsior_2_complete`, `kiri_kin_tha_comissioned`, `naval_shipyards_diplomacy_engaged`, `prometheus_comissioned`, `resolute_comissioned`, `stargazer_comissioned`, `typhon_complete`, `voyagerA_complete`, `voyagerB_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
