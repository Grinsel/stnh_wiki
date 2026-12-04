# Expedition to the Gamma Quadrant

- **Type:** Event
- **ID:** `STH_gamma.2`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.2](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** Expedition to the Gamma Quadrant (text key `STH_gamma.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajoranWormhole_2` ([image](https://www.stnewhorizons.org/pictures/bajoranWormhole2.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description

The discovery of the Bajoran Wormhole has opened up a new quadrant to explore. Our Admirals and Scientists are queuing up to explore the far reaches of this new frontier, exploring the sectors way from the major empires. Our teams have prepared our fleets for an expedition into unknown territories. Shall we set course for adventure?

## Trigger Conditions

The event can only fire if:

- Is Multiplayer: **no**
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 200
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 60
- Is player-controlled
- Is at peace
- Is a normal country
- Is not a Machine Empire
- Is Infester: **no**
- Country flag *"alpha_beta_empire"* is set
- Global flag *"bajoran_wormhole_discovered"* is set
- **Any one of:**
  - **For any owned planet where:**
    - Has Carrier Flag: Planet Bajor
  - **For any subject where:**
    - Country flag *"bajoran_republic"* is set
- **Not all of these:**
  - Country flag *"gamma_1_ongoing"* is set
  - Country flag *"gamma_2_ongoing"* is set
  - Country flag *"gamma_3_ongoing"* is set
  - Country flag *"gamma_missions_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "bajoran system":**
  - **Random System Ambient Object:**
    - **Where:**
      - Has Ambient Object Flag: Wormhole Event Location
    - Remember this as target *"wormhole_event_location"*

## Options (3)

1. Approve the expedition.
2. Send a Legend.
3. Recall existing expeditions.

## Option 1 of 3: Approve the expedition.

Button text key: `STH_gamma.2.a`

### Effects

- Large Fixed Influence Cost: **yes**
- **Enable special project:**
  - Name: Adventure awaits in the Gamma Quadrant
  - Location: Event Target:Wormhole Event Location
  - Owner: Root
- **Enable special project:**
  - Name: Adventure awaits in the Gamma Quadrant
  - Location: Event Target:Wormhole Event Location
  - Owner: Root

## Option 2 of 3: Send a Legend.

Button text key: `STH_gamma.2.c`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Leader Class: Legendary Leader

### Effects

- Large Fixed Influence Cost: **yes**
- **Enable special project:**
  - Name: Adventure awaits in the Gamma Quadrant
  - Location: Event Target:Wormhole Event Location
  - Owner: Root
- **Enable special project:**
  - Name: Adventure awaits in the Gamma Quadrant
  - Location: Event Target:Wormhole Event Location
  - Owner: Root

## Option 3 of 3: Recall existing expeditions.

Button text key: `STH_gamma.2.b`

### Effects

- Set country flag *"gamma_missions_recalled"* (600 days)
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"gamma_mission_fleet_1"* is set
  - Set Event Locked: **no**
  - Remove fleet flag *"gamma_mission_fleet_1"*
  - **The leader:**
    - Remove leader flag *"gamma_mission_leader_1"*
    - Lose trait: **On an Expedition**
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"gamma_mission_fleet_2"* is set
  - Set Event Locked: **no**
  - Remove fleet flag *"gamma_mission_fleet_2"*
  - **The leader:**
    - Remove leader flag *"gamma_mission_leader_2"*
    - Lose trait: **On an Expedition**
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"gamma_mission_fleet_3"* is set
  - Set Event Locked: **no**
  - Remove fleet flag *"gamma_mission_fleet_3"*
  - **The leader:**
    - Remove leader flag *"gamma_mission_leader_3"*
    - Lose trait: **On an Expedition**

### Flags set

`gamma_missions_recalled`

## Triggered By (1)

Events that fire this event:

- [`STH_gamma.1`](https://www.stnewhorizons.org/ai/events/STH_gamma.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_gamma.1`](https://www.stnewhorizons.org/ai/events/STH_gamma.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_gamma.1`](https://www.stnewhorizons.org/ai/events/STH_gamma.1.md)
- depth 1: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.2.md) (`STH_gamma.2`) <- **this event**
- depth 1: [`STH_gamma.3`](https://www.stnewhorizons.org/ai/events/STH_gamma.3.md)

## Flags set by this event

`gamma_missions_recalled`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
