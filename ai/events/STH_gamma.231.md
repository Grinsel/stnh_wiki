# Inbound Communications

- **Type:** Event
- **ID:** `STH_gamma.231`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.231](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.231)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** Inbound Communications (text key `STH_gamma.231.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `no_video_feed_room` ([image](https://www.stnewhorizons.org/pictures/no_video_feed_room.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description

You have our Tosk and we want them back, they belong to us to hunt. This will be your only warning, return them to us now!

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - **The owner:**
    - Country flag *"gamma_missions_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"gamma_ship_name"*
- **The leader:**
  - Remember this as target *"gamma_leader_name"*
- **The fleet:**
  - Remember this as target *"gamma_fleet_name"*
- **The owner:**
  - Remember this as target *"gamma_fleet_owner"*

## Options (4)

1. What do you want with the Tosk?
2. What will you do with them.
3. Take them.
4. You will not take them from us.

## Option 1 of 4: What do you want with the Tosk?

Button text key: `STH_gamma.231.a`

### Effects

- **Response text:** We hunt them, that is all you need to know.
- *Dialog only - no gameplay effects*

## Option 2 of 4: What will you do with them.

Button text key: `STH_gamma.231.b`

### Effects

- **Response text:** This is none of your concern, give them back to us. So we may resume the hunt.
- *Dialog only - no gameplay effects*

## Option 3 of 4: Take them.

Button text key: `STH_gamma.231.c`

### Effects

- **The owner:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"tosk_eavoq"* is set
    - **Kill leader:**
      - Show Notification: **no**
- **If the following is true:**
  - Target "oschean hunters" exists
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"oschean_hunters"* is set
    - Apply opinion modifier *"opinion_large_boost"* towards Target "gamma fleet owner"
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

## Option 4 of 4: You will not take them from us.

Button text key: `STH_gamma.231.d`

### Effects

- **The owner:**
  - **If the following is true:**
    - Target "oschean hunters" exists
  - **Then do:**
    - **Target "oschean hunters":**
      - Apply opinion modifier *"opinion_insult"* towards Target "gamma fleet owner"
- Trigger event [STH_gamma.232](https://www.stnewhorizons.org/ai/events/STH_gamma.232.md) after 3 days

### Triggers events

- [Fleet under Attack](https://www.stnewhorizons.org/ai/events/STH_gamma.232.md) (`STH_gamma.232`)

## Triggered By (1)

Events that fire this event:

- [Communications from the Tosk](https://www.stnewhorizons.org/ai/events/STH_gamma.230.md) (`STH_gamma.230`) - via option 1 "We will help you."

## Triggers (2)

Events this event fires:

- [Fleet under Attack](https://www.stnewhorizons.org/ai/events/STH_gamma.232.md) (`STH_gamma.232`) - from option 4
- [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`) - from option 3

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Gamma Quadrant... Intresting Planet on sensors](https://www.stnewhorizons.org/ai/events/STH_gamma.110.md) (`STH_gamma.110`)
- depth 3: [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`)
- depth 4: [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_gamma.231.md) (`STH_gamma.231`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
