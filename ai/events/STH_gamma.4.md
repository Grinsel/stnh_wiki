# Expedition to the Gamma Quadrant

- **Type:** Event
- **ID:** `STH_gamma.4`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.4](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.4)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** Expedition to the Gamma Quadrant (text key `STH_gamma.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajoranWormhole_2` ([image](https://www.stnewhorizons.org/pictures/bajoranWormhole2.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description

\[gamma_mission_leader.GetName\] has arrived in the Bajor System onboard the \[gamma_ship_name.GetName\] of the \[gamma_fleet_name.GetName\], final preparations have been made at the nearest Starbase and the crew are prepared to embark on the expedition.

The course and destination are now available to select.

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - **The owner:**
    - Country flag *"gamma_missions_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"gamma_ship_name"*
- **The leader:**
  - Remember this as target *"gamma_mission_leader"*
- **The fleet:**
  - Remember this as target *"gamma_fleet_name"*

## Options (4)

1. Set course for the Denkiri Arm.
2. Head for the Obatta Cluster.
3. Travel beyond the Chamra Vortex.
4. Abandon the mission.

## Option 1 of 4: Set course for the Denkiri Arm.

Button text key: `STH_gamma.4.a`

### Shows if

The option is only shown if:

- **None of the following:**
  - **The owner:**
    - **Any Situation:**
      - Is Situation Type: Expedition to the Denkiri Arm.

### Effects

- **The owner:**
  - Huge Fixed Influence Reward: **yes**
- Set ship flag *"gamma_mission_ship_1"*
- Remember this as target *"gamma_mission_ship_1"*
- **The fleet:**
  - **The leader:**
    - Gain trait: **On an Expedition**
    - Set leader flag *"gamma_mission_leader_1"*
    - Remember this as target *"gamma_mission_leader_1"*
  - Set Event Locked: **yes**
  - Set fleet flag *"gamma_mission_fleet_1"*
  - Remember this as target *"gamma_mission_fleet_1"*
- ***Behind the scenes:***
  - **The owner:**
    - Set country flag *"gamma_1_ongoing"*
    - **Start Situation:**
      - Type: Expedition to the Denkiri Arm.

### Flags set

`gamma_1_ongoing`, `gamma_mission_fleet_1`, `gamma_mission_leader_1`, `gamma_mission_ship_1`

## Option 2 of 4: Head for the Obatta Cluster.

Button text key: `STH_gamma.4.b`

### Shows if

The option is only shown if:

- **None of the following:**
  - **The owner:**
    - **Any Situation:**
      - Is Situation Type: Expedition to the Obatta Cluster.

### Effects

- **The owner:**
  - Huge Fixed Influence Reward: **yes**
- Set ship flag *"gamma_mission_ship_2"*
- Remember this as target *"gamma_mission_ship_2"*
- **The fleet:**
  - **The leader:**
    - Gain trait: **On an Expedition**
    - Set leader flag *"gamma_mission_leader_2"*
    - Remember this as target *"gamma_mission_leader_2"*
  - Set Event Locked: **yes**
  - Set fleet flag *"gamma_mission_fleet_2"*
  - Remember this as target *"gamma_mission_fleet_2"*
- ***Behind the scenes:***
  - **The owner:**
    - Set country flag *"gamma_2_ongoing"*
    - **Start Situation:**
      - Type: Expedition to the Obatta Cluster.
- Trigger event [STH_gamma.102](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md) after 102 days (random delay up to 30 days)

### Triggers events

- [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)

### Flags set

`gamma_2_ongoing`, `gamma_mission_fleet_2`, `gamma_mission_leader_2`, `gamma_mission_ship_2`

## Option 3 of 4: Travel beyond the Chamra Vortex.

Button text key: `STH_gamma.4.c`

### Shows if

The option is only shown if:

- **None of the following:**
  - **The owner:**
    - **Any Situation:**
      - Is Situation Type: Expedition to the Chamra Vortex.

### Effects

- **The owner:**
  - Huge Fixed Influence Reward: **yes**
- Set ship flag *"gamma_mission_ship_3"*
- Remember this as target *"gamma_mission_ship_3"*
- **The fleet:**
  - **The leader:**
    - Gain trait: **On an Expedition**
    - Set leader flag *"gamma_mission_leader_3"*
    - Remember this as target *"gamma_mission_leader_3"*
  - Set Event Locked: **yes**
  - Set fleet flag *"gamma_mission_fleet_3"*
  - Remember this as target *"gamma_mission_fleet_3"*
- ***Behind the scenes:***
  - **The owner:**
    - Set country flag *"gamma_3_ongoing"*
    - **Start Situation:**
      - Type: Expedition to the Chamra Vortex.
- Trigger event [STH_gamma.103](https://www.stnewhorizons.org/ai/events/STH_gamma.103.md) after 102 days (random delay up to 30 days)

### Triggers events

- [`STH_gamma.103`](https://www.stnewhorizons.org/ai/events/STH_gamma.103.md)

### Flags set

`gamma_3_ongoing`, `gamma_mission_fleet_3`, `gamma_mission_leader_3`, `gamma_mission_ship_3`

## Option 4 of 4: Abandon the mission.

Button text key: `STH_gamma.4.d`

## Triggers (2)

Events this event fires:

- [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md) - from option 2
- [`STH_gamma.103`](https://www.stnewhorizons.org/ai/events/STH_gamma.103.md) - from option 3

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`) <- **this event**
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 1: [`STH_gamma.103`](https://www.stnewhorizons.org/ai/events/STH_gamma.103.md)
- depth 2: [Gamma Quadrant... Intresting Planet on sensors](https://www.stnewhorizons.org/ai/events/STH_gamma.110.md) (`STH_gamma.110`)
- depth 2: [The Quickening](https://www.stnewhorizons.org/ai/events/STH_gamma.120.md) (`STH_gamma.120`)
- depth 2: [Unusual Asteroid Detected](https://www.stnewhorizons.org/ai/events/STH_gamma.130.md) (`STH_gamma.130`)
- depth 2: [`STH_gamma.140`](https://www.stnewhorizons.org/ai/events/STH_gamma.140.md)
- depth 2: [Fleet Under Attack](https://www.stnewhorizons.org/ai/events/STH_gamma.150.md) (`STH_gamma.150`)
- depth 3: [Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_gamma.111.md) (`STH_gamma.111`)
- depth 3: [New Culture Discovered](https://www.stnewhorizons.org/ai/events/STH_gamma.116.md) (`STH_gamma.116`)
- depth 3: [A lifeless planet found](https://www.stnewhorizons.org/ai/events/STH_gamma.117.md) (`STH_gamma.117`)
- depth 3: [MIneral rich planet found](https://www.stnewhorizons.org/ai/events/STH_gamma.118.md) (`STH_gamma.118`)
- depth 3: [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`)
- depth 3: [The Quickening](https://www.stnewhorizons.org/ai/events/STH_gamma.121.md) (`STH_gamma.121`)
- depth 3: [Asteroid Facility](https://www.stnewhorizons.org/ai/events/STH_gamma.131.md) (`STH_gamma.131`)
- depth 3: [Asteroid Facility](https://www.stnewhorizons.org/ai/events/STH_gamma.132.md) (`STH_gamma.132`)
- depth 3: [Asteroid Colony](https://www.stnewhorizons.org/ai/events/STH_gamma.133.md) (`STH_gamma.133`)
- depth 3: [Asteroid Colony](https://www.stnewhorizons.org/ai/events/STH_gamma.134.md) (`STH_gamma.134`)
- depth 3: [Asteroid Colony](https://www.stnewhorizons.org/ai/events/STH_gamma.135.md) (`STH_gamma.135`)
- depth 3: [Fleet Under Attack](https://www.stnewhorizons.org/ai/events/STH_gamma.136.md) (`STH_gamma.136`)
- depth 3: [Fleet Under Attack](https://www.stnewhorizons.org/ai/events/STH_gamma.137.md) (`STH_gamma.137`)
- depth 3: [A new nebula discovered](https://www.stnewhorizons.org/ai/events/STH_gamma.141.md) (`STH_gamma.141`)
- depth 3: [A new nebula discovered](https://www.stnewhorizons.org/ai/events/STH_gamma.142.md) (`STH_gamma.142`)
- depth 3: [Ambush at the Nebula](https://www.stnewhorizons.org/ai/events/STH_gamma.143.md) (`STH_gamma.143`)
- depth 3: [Fleet Victory](https://www.stnewhorizons.org/ai/events/STH_gamma.151.md) (`STH_gamma.151`)
- depth 3: [Fleet Defeated](https://www.stnewhorizons.org/ai/events/STH_gamma.152.md) (`STH_gamma.152`)
- depth 4: [Mission Successful](https://www.stnewhorizons.org/ai/events/STH_gamma.112.md) (`STH_gamma.112`)
- depth 4: [Away team captured!](https://www.stnewhorizons.org/ai/events/STH_gamma.113.md) (`STH_gamma.113`)
- depth 3: [`STH_gamma.201`](https://www.stnewhorizons.org/ai/events/STH_gamma.201.md)
- depth 3: [`STH_gamma.203`](https://www.stnewhorizons.org/ai/events/STH_gamma.203.md)
- depth 4: [Fleet has returned home](https://www.stnewhorizons.org/ai/events/STH_gamma.401.md) (`STH_gamma.401`)
- depth 4: [The Quickening](https://www.stnewhorizons.org/ai/events/STH_gamma.122.md) (`STH_gamma.122`)
- depth 4: [Away team rescued](https://www.stnewhorizons.org/ai/events/STH_gamma.114.md) (`STH_gamma.114`)
- depth 4: [Mission a disaster](https://www.stnewhorizons.org/ai/events/STH_gamma.115.md) (`STH_gamma.115`)
- depth 4: [Karemma Traders](https://www.stnewhorizons.org/ai/events/STH_gamma.210.md) (`STH_gamma.210`)
- depth 4: [SOS Call Recieved](https://www.stnewhorizons.org/ai/events/STH_gamma.220.md) (`STH_gamma.220`)
- depth 4: [Communications from the Tosk](https://www.stnewhorizons.org/ai/events/STH_gamma.230.md) (`STH_gamma.230`)
- depth 5: [`STH_gamma.123`](https://www.stnewhorizons.org/ai/events/STH_gamma.123.md)
- depth 5: [`STH_gamma.221`](https://www.stnewhorizons.org/ai/events/STH_gamma.221.md)
- depth 4: [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_gamma.231.md) (`STH_gamma.231`)
- depth 4: [Unable to find a cure for the Quickening](https://www.stnewhorizons.org/ai/events/STH_gamma.124.md) (`STH_gamma.124`)
- depth 4: [The Quickening, a cure found](https://www.stnewhorizons.org/ai/events/STH_gamma.129.md) (`STH_gamma.129`)
- depth 4: [SOS Call Recieved](https://www.stnewhorizons.org/ai/events/STH_gamma.222.md) (`STH_gamma.222`)
- depth 4: [SOS Call Recieved](https://www.stnewhorizons.org/ai/events/STH_gamma.223.md) (`STH_gamma.223`)
- depth 4: [SOS Call Recieved](https://www.stnewhorizons.org/ai/events/STH_gamma.224.md) (`STH_gamma.224`)
- depth 5: [Fleet under Attack](https://www.stnewhorizons.org/ai/events/STH_gamma.232.md) (`STH_gamma.232`)
- depth 5: [Interference detected on Teplan](https://www.stnewhorizons.org/ai/events/STH_gamma.125.md) (`STH_gamma.125`)
- depth 4: [Fleet Victorious](https://www.stnewhorizons.org/ai/events/STH_gamma.225.md) (`STH_gamma.225`)
- depth 5: [Fleet Defeated](https://www.stnewhorizons.org/ai/events/STH_gamma.226.md) (`STH_gamma.226`)
- depth 5: [Ship defence complete](https://www.stnewhorizons.org/ai/events/STH_gamma.233.md) (`STH_gamma.233`)
- depth 6: [Ship's defences breached](https://www.stnewhorizons.org/ai/events/STH_gamma.234.md) (`STH_gamma.234`)
- depth 6: [Incoming Transmission from the Dominion](https://www.stnewhorizons.org/ai/events/STH_gamma.126.md) (`STH_gamma.126`)
- depth 4: [Freedom for the Tosk](https://www.stnewhorizons.org/ai/events/STH_gamma.235.md) (`STH_gamma.235`)
- depth 7: [Response to our message](https://www.stnewhorizons.org/ai/events/STH_gamma.127.md) (`STH_gamma.127`)
- depth 3: [`STH_gamma.101`](https://www.stnewhorizons.org/ai/events/STH_gamma.101.md)
- depth 3: [`STH_gamma.202`](https://www.stnewhorizons.org/ai/events/STH_gamma.202.md)
- depth 3: [`STH_gamma.301`](https://www.stnewhorizons.org/ai/events/STH_gamma.301.md)
- depth 3: [`STH_gamma.302`](https://www.stnewhorizons.org/ai/events/STH_gamma.302.md)
- depth 3: [`STH_gamma.303`](https://www.stnewhorizons.org/ai/events/STH_gamma.303.md)
- depth 4: [Fleet Victory](https://www.stnewhorizons.org/ai/events/STH_gamma.144.md) (`STH_gamma.144`)
- depth 4: [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.314.md) (`STH_gamma.314`)
- depth 4: [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.310.md) (`STH_gamma.310`)
- depth 5: [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.313.md) (`STH_gamma.313`)
- depth 5: [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.311.md) (`STH_gamma.311`)
- depth 6: [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.312.md) (`STH_gamma.312`)
- depth 6: [Children of Time](https://www.stnewhorizons.org/ai/events/STH_gamma.315.md) (`STH_gamma.315`)

## Flags set by this event

`gamma_1_ongoing`, `gamma_2_ongoing`, `gamma_3_ongoing`, `gamma_mission_fleet_1`, `gamma_mission_fleet_2`, `gamma_mission_fleet_3`, `gamma_mission_leader_1`, `gamma_mission_leader_2`, `gamma_mission_leader_3`, `gamma_mission_ship_1`, `gamma_mission_ship_2`, `gamma_mission_ship_3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
