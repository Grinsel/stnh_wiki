# Available Starship designs

- **Type:** Event
- **ID:** `STH_shipyards.32`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.32](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.32)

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

## Options (10)

1. USS Voyager NCC-74656.
2. USS Titan NCC-80102.
3. USS Titan NCC-80102-A.
4. USS Aventine NCC-82602.
5. USS Stargazer NCC-82893.
6. USS Dauntless NCC-80816.
7. USS Zheng He NCC-78641.
8. USS Protostar NX-76884.
9. Back.
10. Goodbye.

## Option 1 of 10: USS Voyager NCC-74656.

Button text key: `STH_shipyards.30.q`

### Requires

The option can only be picked if:

- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 200
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 70
- **The owner:**
  - **Not:** Country flag *"drydock_fed_explorer_intrepid_class"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 1250
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 200
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 300
  - **Resource Stockpile Compare:**
    - Resource: Topaline
    - Value: at least 10
  - **Resource Stockpile Compare:**
    - Resource: Kemocite
    - Value: at least 10
  - **Not:** Country flag *"confederacy_of_earth"* is set
  - **Any Planet Within Border:**
    - Has Carrier Flag: Baku Metaphasic OR Has Carrier Flag: The Badlands OR Has Carrier Flag: Bassen Rift OR Has Carrier Flag: Altamid Planet

### Shows if

The option is only shown if:

- Has researched **Streamlined Hull Design**
- **None of these:**
  - **For any owned ship where:**
    - Ship flag *"voyager"* is set
  - Country flag *"caretaker_event_started"* is set
  - Country flag *"voyager_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Tiny Fixed Kemocite Reward: **yes**
- Trigger event [STH_shipyards.515](https://www.stnewhorizons.org/ai/events/STH_shipyards.515.md) after 190 days
- Set country flag *"voyager_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +191 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [`STH_shipyards.515`](https://www.stnewhorizons.org/ai/events/STH_shipyards.515.md)

### Flags set

`voyager_comissioned`

## Option 2 of 10: USS Titan NCC-80102.

Button text key: `STH_shipyards.30.j`

### Requires

The option can only be picked if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 1400
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 350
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

- Has researched **Streamlined Hull Design**
- **Not:** Country flag *"titan_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Tiny Fixed Kemocite Reward: **yes**
- Trigger event [STH_shipyards.510](https://www.stnewhorizons.org/ai/events/STH_shipyards.510.md) after 370 days
- Set country flag *"titan_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +371 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.510.md) (`STH_shipyards.510`)

### Flags set

`titan_comissioned`

## Option 3 of 10: USS Titan NCC-80102-A.

Button text key: `STH_shipyards.30.titana`

### Requires

The option can only be picked if:

- **The owner:**
  - Country flag *"titan_complete"* is set
  - **None of the following:**
    - **For any owned ship where:**
      - Ship flag *"legend_titan"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 1650
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 640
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

- Has researched **Future-Tech Starship Design**
- **Not:** Country flag *"titanA_complete"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -1650, Trained Officers -640, Dilithium -100, Topaline -20, Kemocite -20
- Trigger event [STH_shipyards.525](https://www.stnewhorizons.org/ai/events/STH_shipyards.525.md) after 300 days
- Set country flag *"titanA_complete"*
- **Sth Advanced Shipyard Begin Construction:**
  - +301 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.525.md) (`STH_shipyards.525`)

### Flags set

`titanA_complete`

## Option 4 of 10: USS Aventine NCC-82602.

Button text key: `STH_shipyards.30.k`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_fed_advanced_cruiser_vesta"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 1500
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 750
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

- Has researched **Future-Tech Overhaul**
- **Not:** Country flag *"aventine_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Tiny Fixed Kemocite Reward: **yes**
- Trigger event [STH_shipyards.509](https://www.stnewhorizons.org/ai/events/STH_shipyards.509.md) after 400 days
- Set country flag *"aventine_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +401 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.509.md) (`STH_shipyards.509`)

### Flags set

`aventine_comissioned`

## Option 5 of 10: USS Stargazer NCC-82893.

Button text key: `STH_shipyards.30.u`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_fed_mmv_sagan"* is set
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

- Has researched **The Light in the Darkness**
- **Not:** Country flag *"stargazer_2_complete"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -1700, Trained Officers -650, Dilithium -100, Topaline -20, Kemocite -20
- Trigger event [STH_shipyards.522](https://www.stnewhorizons.org/ai/events/STH_shipyards.522.md) after 345 days
- Set country flag *"stargazer_2_complete"*
- **Sth Advanced Shipyard Begin Construction:**
  - +346 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [USS Stargazer NCC-82893 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.522.md) (`STH_shipyards.522`)

### Flags set

`stargazer_2_complete`

## Option 6 of 10: USS Dauntless NCC-80816.

Button text key: `STH_shipyards.30.v`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_fed_explorer_dauntless"* is set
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

- Has researched **Long Range Slipstream Prototype**
- **Not:** Country flag *"dauntless_complete"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -1700, Trained Officers -650, Dilithium -100, Topaline -20, Kemocite -20
- Trigger event [STH_shipyards.523](https://www.stnewhorizons.org/ai/events/STH_shipyards.523.md) after 345 days
- Set country flag *"dauntless_complete"*
- **Sth Advanced Shipyard Begin Construction:**
  - +346 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.523.md) (`STH_shipyards.523`)

### Flags set

`dauntless_complete`

## Option 7 of 10: USS Zheng He NCC-78641.

Button text key: `STH_shipyards.30.s`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_fed_adv_heavy_cruiser_inquiry"* is set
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

- Has researched **Advanced Heavy Escort Prototype**
- **Not:** Country flag *"zhenghe_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -1700, Trained Officers -650, Dilithium -100, Topaline -20, Kemocite -20
- Trigger event [STH_shipyards.518](https://www.stnewhorizons.org/ai/events/STH_shipyards.518.md) after 400 days
- Set country flag *"zhenghe_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +401 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [USS Zheng He NCC-78641 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.518.md) (`STH_shipyards.518`)

### Flags set

`zhenghe_comissioned`

## Option 8 of 10: USS Protostar NX-76884.

Button text key: `STH_shipyards.30.proto`

### Requires

The option can only be picked if:

- **The owner:**
  - **Not:** Country flag *"drydock_fed_scout_protostar"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 350
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 70
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 35
  - **Resource Stockpile Compare:**
    - Resource: Topaline
    - Value: at least 25
  - **Resource Stockpile Compare:**
    - Resource: Kemocite
    - Value: at least 25

### Shows if

The option is only shown if:

- Has researched **Future-Tech Overhaul**
- **Not:** Country flag *"protostar_comissioned"* is set

### Effects

- Custom Gui: STH Green Option
- Gain Alloys -350, Trained Officers -70, Dilithium -35, Topaline -25, Kemocite -25
- Trigger event [STH_shipyards.535](https://www.stnewhorizons.org/ai/events/STH_shipyards.535.md) after 105 days
- Set country flag *"protostar_comissioned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +106 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.535.md) (`STH_shipyards.535`)

### Flags set

`protostar_comissioned`

## Option 9 of 10: Back.

Button text key: `STH_naval_museum.1001.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_shipyards.29](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md)
  - Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)

## Option 10 of 10: Goodbye.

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

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`) - via option 4 "2360+ Era Ships."

## Triggers (9)

Events this event fires:

- [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`) - from option 9
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.509.md) (`STH_shipyards.509`) - from option 4
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.510.md) (`STH_shipyards.510`) - from option 2
- [`STH_shipyards.515`](https://www.stnewhorizons.org/ai/events/STH_shipyards.515.md) - from option 1
- [USS Zheng He NCC-78641 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.518.md) (`STH_shipyards.518`) - from option 7
- [USS Stargazer NCC-82893 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.522.md) (`STH_shipyards.522`) - from option 5
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.523.md) (`STH_shipyards.523`) - from option 6
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.525.md) (`STH_shipyards.525`) - from option 3
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.535.md) (`STH_shipyards.535`) - from option 8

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
- depth 7: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.32.md) (`STH_shipyards.32`) <- **this event**

## Flags set by this event

`aventine_comissioned`, `dauntless_complete`, `naval_shipyards_diplomacy_engaged`, `protostar_comissioned`, `stargazer_2_complete`, `titan_comissioned`, `titanA_complete`, `voyager_comissioned`, `zhenghe_comissioned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
