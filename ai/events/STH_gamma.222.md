# SOS Call Recieved

- **Type:** Event
- **ID:** `STH_gamma.222`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.222](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.222)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** SOS Call Recieved (text key `STH_gamma.222.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_generic_ship` ([image](https://www.stnewhorizons.org/pictures/generic.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

On arriving at the coordinates of the distress call our fleets come across a Nyberrite Cruiser testing a new warp drive system, it appears that during the test the engine failed leaving the cruiser drifting in space. Our engineers were able to render assistance to the vessel and restore the ships original engines allowing them to continue on their way home.

## Description variant 2 of 4

On arriving at the site of the distress call, the \[gamma_fleet_name.GetName\] were only able to find the debris of what was once a large ship. A number of detailed scans have picked up a number of escape pods containing members of the Rakharian Free States.

A swift rescue of the crews within the escape pods allows us to return them back to one of their Starbases, much to the gratitude of the Rakharians.

## Description variant 3 of 4

The \[gamma_fleet_name.GetName\] arrives at the scene of a battle and in the midst of the battlefield a small shuttle is transmitting a distress call. It looks as if a Argrathian diplomatic delegation has become caught in the battle by mistake. Engaging in a daring rescue mission our teams were able to extract the dignitaries from the battlefield and return them to Argrathian space.

## Description variant 4 of 4

We have found a transport submitting a distress call, communications with the ship are offline, as \[gamma_leader_name.GetName\] attempts to lock on to the transport another vessel drops out of warp next to our fleet. The transport is a prison transport that had been overrun. The Skrreeans are under the impression that we were attempting to help the prisoners escape.

After persuading them that our intervention was purely well meaning, the Skrreeans ask us to be on our way.

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - **The owner:**
    - Country flag *"gamma_missions_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **25:**
    - **Set Timed Ship Flag:**
      - Flag: Gamma Sos Nyberite
      - `days = 10`
  - **25:**
    - **Set Timed Ship Flag:**
      - Flag: Gamma Sos Rakhari
      - `days = 10`
  - **25:**
    - **Set Timed Ship Flag:**
      - Flag: Gamma Sos Argathi
      - `days = 10`
  - **25:**
    - **Set Timed Ship Flag:**
      - Flag: Gamma Sos Skkreen
      - `days = 10`
- Remember this as target *"gamma_ship_name"*
- **The leader:**
  - Remember this as target *"gamma_leader_name"*
- **The fleet:**
  - Remember this as target *"gamma_fleet_name"*
- **The owner:**
  - Remember this as target *"fleet_owner"*

## Options (4)

1. The Nyberrite Alliance is pleased.
2. The Rakharian Free States send their thanks.
3. The Argrathian Commonwealth are grateful.
4. The Argrathian Commonwealth are grateful.

## Option 1 of 4: The Nyberrite Alliance is pleased.

Button text key: `STH_gamma.222.a`

### Requires

The option can only be picked if:

- Ship flag *"gamma_sos_nyberite"* is set

### Effects

- **The leader:**
  - +100 Add Experience
- **Pick a random country:**
  - **Where:**
    - Country flag *"nyberrite_alliance"* is set
  - Apply opinion modifier *"opinion_small_boost"* towards Target "fleet owner"
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_1"* is set
- **Then do:**
  - Move Gamma Expo Year 2: **yes**
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_2"* is set
- **Then do:**
  - Move Gamma Expo Year 3: **yes**
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_3"* is set
- **Then do:**
  - Trigger event [STH_gamma.400](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) after 360 days (random delay up to 30 days)

### Triggers events

- [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`)

## Option 2 of 4: The Rakharian Free States send their thanks.

Button text key: `STH_gamma.222.b`

### Requires

The option can only be picked if:

- Ship flag *"gamma_sos_rakhari"* is set

### Effects

- **The leader:**
  - +100 Add Experience
- **Pick a random country:**
  - **Where:**
    - Country flag *"rakharian_free_states"* is set
  - Apply opinion modifier *"opinion_small_boost"* towards Target "fleet owner"
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_1"* is set
- **Then do:**
  - Move Gamma Expo Year 2: **yes**
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_2"* is set
- **Then do:**
  - Move Gamma Expo Year 3: **yes**
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_3"* is set
- **Then do:**
  - Trigger event [STH_gamma.400](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) after 360 days (random delay up to 30 days)

### Triggers events

- [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`)

## Option 3 of 4: The Argrathian Commonwealth are grateful.

Button text key: `STH_gamma.222.c`

### Requires

The option can only be picked if:

- Ship flag *"gamma_sos_argathi"* is set

### Effects

- **The leader:**
  - +100 Add Experience
- **Pick a random country:**
  - **Where:**
    - Country flag *"argrathian_commonwealth"* is set
  - Apply opinion modifier *"opinion_small_boost"* towards Target "fleet owner"
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_1"* is set
- **Then do:**
  - Move Gamma Expo Year 2: **yes**
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_2"* is set
- **Then do:**
  - Move Gamma Expo Year 3: **yes**
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_3"* is set
- **Then do:**
  - Trigger event [STH_gamma.400](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) after 360 days (random delay up to 30 days)

### Triggers events

- [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`)

## Option 4 of 4: The Argrathian Commonwealth are grateful.

Button text key: `STH_gamma.222.c`

### Requires

The option can only be picked if:

- Ship flag *"gamma_sos_skkreen"* is set

### Effects

- **The leader:**
  - +100 Add Experience
- **Pick a random country:**
  - **Where:**
    - Country flag *"skrreean_republic"* is set
  - Apply opinion modifier *"opinion_small_boost"* towards Target "fleet owner"
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_1"* is set
- **Then do:**
  - Move Gamma Expo Year 2: **yes**
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_2"* is set
- **Then do:**
  - Move Gamma Expo Year 3: **yes**
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_3"* is set
- **Then do:**
  - Trigger event [STH_gamma.400](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) after 360 days (random delay up to 30 days)

### Triggers events

- [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`)

## Triggered By (1)

Events that fire this event:

- [`STH_gamma.221`](https://www.stnewhorizons.org/ai/events/STH_gamma.221.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`) - from option 1, option 2, option 3, option 4

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Gamma Quadrant... Intresting Planet on sensors](https://www.stnewhorizons.org/ai/events/STH_gamma.110.md) (`STH_gamma.110`)
- depth 3: [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`)
- depth 4: [SOS Call Recieved](https://www.stnewhorizons.org/ai/events/STH_gamma.222.md) (`STH_gamma.222`) <- **this event**

## Flags set by this event

`gamma_sos_argathi`, `gamma_sos_nyberite`, `gamma_sos_rakhari`, `gamma_sos_skkreen`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
