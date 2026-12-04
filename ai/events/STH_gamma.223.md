# SOS Call Recieved

- **Type:** Event
- **ID:** `STH_gamma.223`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.223](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.223)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** SOS Call Recieved (text key `STH_gamma.223.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_generic_ship` ([image](https://www.stnewhorizons.org/pictures/generic.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

As the \[gamma_fleet_name.GetName\] arrives at the scene of the distress call, it soon becomes apparent that what appeared to be weapons fire is in fact the testing of a new weapons system onboard a Nyberrite cruiser.

The Nyberrite's are not pleased that we have placed ourselves on the scene of a secretive weapons test and order us to leave the vicinity immediately.

## Description variant 2 of 4

As the \[gamma_fleet_name.GetName\] arrives at the scene of the distress call, the crew discover a small ship adrift in space, on attempting to rescue the crew \[gamma_ship_name.GetName\] is hailed by the Rakharian Free States accusing us of interfering with a right of passage ceremony for their adolescents.

Their wardens rather crudely ask us to leave the area quickly.

## Description variant 3 of 4

As the \[gamma_fleet_name.GetName\] arrives at the scene of the distress call, the crew discover a small cruiser suffering from a mass power relay overload, our engineering team believe they were attempting to increase their power output.

Before we can offer help, the Argrathian Commonwealth contact us rudely asking us to leave, we are told quite simply that the Argrathian Commonwealth takes care of its own.

## Description variant 4 of 4

As the \[gamma_fleet_name.GetName\] arrives at the scene of the distress call, the crew discover a small cruiser suffering from a hull breach, as our fleet approaches ready to attempt to help. The Skrreean Captain rudely tells us to mind our own business and leave them alone.

You can't help everyone...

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

1. The Nyberrite Alliance are insulted.
2. The Rakharian Free States are offended.
3. The Argrathian Commonwealth are annoyed.
4. The Skrreean Republic are insulted.

## Option 1 of 4: The Nyberrite Alliance are insulted.

Button text key: `STH_gamma.223.a`

### Requires

The option can only be picked if:

- Ship flag *"gamma_sos_nyberite"* is set

### Effects

- **The leader:**
  - +50 Add Experience
- **Pick a random country:**
  - **Where:**
    - Country flag *"nyberrite_alliance"* is set
  - Apply opinion modifier *"opinion_insult"* towards Target "fleet owner"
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

## Option 2 of 4: The Rakharian Free States are offended.

Button text key: `STH_gamma.223.b`

### Requires

The option can only be picked if:

- Ship flag *"gamma_sos_rakhari"* is set

### Effects

- **The leader:**
  - +100 Add Experience
- **Pick a random country:**
  - **Where:**
    - Country flag *"rakharian_free_states"* is set
  - Apply opinion modifier *"opinion_insult"* towards Target "fleet owner"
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

## Option 3 of 4: The Argrathian Commonwealth are annoyed.

Button text key: `STH_gamma.223.c`

### Requires

The option can only be picked if:

- Ship flag *"gamma_sos_argathi"* is set

### Effects

- **The leader:**
  - +100 Add Experience
- **Pick a random country:**
  - **Where:**
    - Country flag *"argrathian_commonwealth"* is set
  - Apply opinion modifier *"opinion_insult"* towards Target "fleet owner"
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

## Option 4 of 4: The Skrreean Republic are insulted.

Button text key: `STH_gamma.223.d`

### Requires

The option can only be picked if:

- Ship flag *"gamma_sos_skkreen"* is set

### Effects

- **The leader:**
  - +100 Add Experience
- **Pick a random country:**
  - **Where:**
    - Country flag *"skrreean_republic"* is set
  - Apply opinion modifier *"opinion_insult"* towards Target "fleet owner"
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
- depth 4: [SOS Call Recieved](https://www.stnewhorizons.org/ai/events/STH_gamma.223.md) (`STH_gamma.223`) <- **this event**

## Flags set by this event

`gamma_sos_argathi`, `gamma_sos_nyberite`, `gamma_sos_rakhari`, `gamma_sos_skkreen`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
