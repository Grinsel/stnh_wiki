# A Matter of Time

- **Type:** Event
- **ID:** `STH_a_matter_of_time.10`
- **Listed in:** [Events > STH_a_matter_of_time](https://www.stnewhorizons.org/ai/events/groups/sth-a-matter-of-time.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_a_matter_of_time&selectedEvent=STH_a_matter_of_time.10](https://www.stnewhorizons.org/events.html?namespace=STH_a_matter_of_time&selectedEvent=STH_a_matter_of_time.10)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_a_matter_of_time` (faction: generic, category: anomaly, 20 events)
- **Title:** A Matter of Time (text key `STH_a_matter_of_time.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_aMatterOfTime2` ([image](https://www.stnewhorizons.org/pictures/aMatterOfTime2.webp))
- **Source file:** `STH_anomaly_a_matter_of_time.txt`

## Description

The vessel responds to the hail.

'\[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\], please move about one metre to your right.'

Confused, the \[Root.Owner.GetCaptainTitle\] moves aside as a \[Root.Owner.GetSpeciesName\] materialises on the bridge.

'Excellent! Now my name is Professor \[timeHistorian.GetName\] and I've travelled back in time two centuries to study the crew of the \[Root.GetFleetName\]. The exploits of this ship and \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] are legendary in my time.' \[timeHistorian.GetSheHe\] says.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Owner Species
    - Name:
    - +4 Skill
    - **Traits:**
      - Trait: Spark of Genius
  - **The newly created leader:**
    - Recruitable: **no**
    - Remember this as target *"timeHistorian"*
    - **If the following is true:**
      - **The species:**
        - Species class is **Humanoid**
      - Gender: Male
      - **Not:** Global flag *"Rasmussen"* is set
    - **Then do:**
      - **Randomly choose one of:**
        - **50:**
          - Rename to **"Berlinghoff Rasmussen"**
          - Set global flag *"Rasmussen"*
        - **50:**

## Options (3)

1. Assist the historian.
2. Refuse to be studied.
3. Seize the time traveller.

## Option 1 of 3: Assist the historian.

Button text key: `STH_a_matter_of_time.10.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - Trigger event [STH_a_matter_of_time.20](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.20.md)
    - **10:**
      - Trigger event [STH_a_matter_of_time.25](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.25.md)
    - **10:**
      - Trigger event [STH_a_matter_of_time.30](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.30.md)

### Triggers events

- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.20.md) (`STH_a_matter_of_time.20`)
- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.25.md) (`STH_a_matter_of_time.25`)
- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.30.md) (`STH_a_matter_of_time.30`)

## Option 2 of 3: Refuse to be studied.

Button text key: `STH_a_matter_of_time.10.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - Trigger event [STH_a_matter_of_time.40](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.40.md)
    - **10:**
      - Trigger event [STH_a_matter_of_time.41](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.41.md)

### Triggers events

- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.40.md) (`STH_a_matter_of_time.40`)
- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.41.md) (`STH_a_matter_of_time.41`)

## Option 3 of 3: Seize the time traveller.

Button text key: `STH_a_matter_of_time.10.c`

### Requires

The option can only be picked if:

- **The owner:**
  - Is Authoritarian

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - Trigger event [STH_a_matter_of_time.50](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.50.md)
    - **10:**
      - Trigger event [STH_a_matter_of_time.51](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.51.md)
    - **10:**
      - Trigger event [STH_a_matter_of_time.52](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.52.md)

### Triggers events

- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.50.md) (`STH_a_matter_of_time.50`)
- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.51.md) (`STH_a_matter_of_time.51`)
- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.52.md) (`STH_a_matter_of_time.52`)

## Triggered By (1)

Events that fire this event:

- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.1.md) (`STH_a_matter_of_time.1`) - via option 1 "Open hailing frequencies."

## Triggers (8)

Events this event fires:

- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.20.md) (`STH_a_matter_of_time.20`) - from option 1
- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.25.md) (`STH_a_matter_of_time.25`) - from option 1
- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.30.md) (`STH_a_matter_of_time.30`) - from option 1
- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.40.md) (`STH_a_matter_of_time.40`) - from option 2
- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.41.md) (`STH_a_matter_of_time.41`) - from option 2
- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.50.md) (`STH_a_matter_of_time.50`) - from option 3
- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.51.md) (`STH_a_matter_of_time.51`) - from option 3
- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.52.md) (`STH_a_matter_of_time.52`) - from option 3

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.1.md) (`STH_a_matter_of_time.1`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.1.md) (`STH_a_matter_of_time.1`)
- depth 1: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.10.md) (`STH_a_matter_of_time.10`) <- **this event**

## Flags set by this event

`Rasmussen`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
