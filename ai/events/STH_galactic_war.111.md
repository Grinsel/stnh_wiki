# Battle of the Binary Stars

- **Type:** Event
- **ID:** `STH_galactic_war.111`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.111](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.111)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Battle of the Binary Stars (text key `STH_galactic_war.111.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

We have become complacent in the time since we last battled the Federation at Donatu V. Our purity is a threat to them. They wish to drag us into the muck where Humans, Vulcans, Tellarites, and filthy Andorians mix... Great leaders, everything I say will come to pass. Look to the stars...our destiny has arrived. Here it comes. Their lie...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **If the following is true:**
    - **For any owned leader where:**
      - Leader flag *"tkuvmaLeader"* is set
  - **Then do:**
    - **Pick a random owned leader:**
      - **Where:**
        - Leader flag *"tkuvmaLeader"* is set
      - Remember this as target *"tkuvmaLeader"*
  - **Otherwise:**
    - **Create a new leader:**
      - Class: Commander
      - Species: Event Target:KlingonSpecies
      - Name: T'Kuvma
      - Gender: Male
      - +30 Set Age
      - +2 Skill
      - **Traits:**
        - Trait: Beacon of Kahless
        - Trait: Stubborn
        - Trait: Squadron Leader
        - Trait: House of T'kuvma
      - **Effect:**
        - Recruitable: **yes**
        - Set leader flag *"tkuvmaLeader"*
        - Kdf Hero Recruit Message: **yes**
        - Remember this as target *"tkuvmaLeader"*
        - Change Leader Portrait: Chartkuvma

## Options (2)

1. Open Fire.
2. We come in peace.

## Option 1 of 2: Open Fire.

Button text key: `STH_galactic_war.111.a`

### Effects

- Gain Unity -5
- Set country flag *"STH_galactic_war_111_a_vulcan_hello"*
- ***Behind the scenes:***
  - Trigger event [STH_galactic_war.114](https://www.stnewhorizons.org/ai/events/STH_galactic_war.114.md)
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - Trigger event [STH_galactic_war.113](https://www.stnewhorizons.org/ai/events/STH_galactic_war.113.md)
  - **For every country:**
    - **Where:**
      - Has communications with Target "united federation of planets"
      - **None of these:**
        - Is the same as Target "klingon empire"
    - Trigger event [STH_galactic_war.112](https://www.stnewhorizons.org/ai/events/STH_galactic_war.112.md)

### Triggers events

- [Skirmish between Klingon and Federation Forces](https://www.stnewhorizons.org/ai/events/STH_galactic_war.112.md) (`STH_galactic_war.112`)
- [Battle of the Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.113.md) (`STH_galactic_war.113`)
- [Battle of the Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.114.md) (`STH_galactic_war.114`)

### Flags set

`STH_galactic_war_111_a_vulcan_hello`

## Option 2 of 2: We come in peace.

Button text key: `STH_galactic_war.111.b`

### Effects

- Set country flag *"STH_galactic_war_111_we_come_in_peace"*
- Trigger event [STH_galactic_war.114](https://www.stnewhorizons.org/ai/events/STH_galactic_war.114.md) after 2 days

### Triggers events

- [Battle of the Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.114.md) (`STH_galactic_war.114`)

### Flags set

`STH_galactic_war_111_we_come_in_peace`

## Triggered By (1)

Events that fire this event:

- [The Vulcan Hello](https://www.stnewhorizons.org/ai/events/STH_galactic_war.110.md) (`STH_galactic_war.110`) - via option 1 "Klingons."

## Triggers (3)

Events this event fires:

- [Skirmish between Klingon and Federation Forces](https://www.stnewhorizons.org/ai/events/STH_galactic_war.112.md) (`STH_galactic_war.112`) - from option 1
- [Battle of the Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.113.md) (`STH_galactic_war.113`) - from option 1
- [Battle of the Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.114.md) (`STH_galactic_war.114`) - from option 1, option 2

## Event Chain

Part of a chain of 31 events linked by triggering. Chain start: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md)
- depth 1: [Ship of the Dead recovered](https://www.stnewhorizons.org/ai/events/STH_galactic_war.131.md) (`STH_galactic_war.131`)
- depth 2: [`STH_galactic_war.102`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.102.md)
- depth 3: [Contact lost with remote relay station](https://www.stnewhorizons.org/ai/events/STH_galactic_war.108.md) (`STH_galactic_war.108`)
- depth 4: [Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.109.md) (`STH_galactic_war.109`)
- depth 5: [The Vulcan Hello](https://www.stnewhorizons.org/ai/events/STH_galactic_war.110.md) (`STH_galactic_war.110`)
- depth 6: [Battle of the Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.111.md) (`STH_galactic_war.111`) <- **this event**

## Flags set by this event

`STH_galactic_war_111_a_vulcan_hello`, `STH_galactic_war_111_we_come_in_peace`, `tkuvmaLeader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
